import fs from "node:fs/promises";
import path from "node:path";
import { google } from "googleapis";
import { getServerEnv } from "@/lib/env";
import { generateEventId } from "@/lib/security/booking-security";
import type { BookingRecord, BookingStatus, BookingTimelineEvent } from "@/types/booking";

const BOOKINGS_SHEET = "Bookings";
const TIMELINE_SHEET = "BookingTimeline";

const LOCAL_DATA_DIR = path.join(process.cwd(), ".data");
const LOCAL_DATA_FILE = path.join(LOCAL_DATA_DIR, "bookings.json");

interface LocalStore {
  bookings: BookingRecord[];
  timeline: BookingTimelineEvent[];
}

export function isGoogleSheetsConfigured(): boolean {
  const env = getServerEnv();
  return Boolean(
    env.GOOGLE_SHEETS_SPREADSHEET_ID &&
      env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY
  );
}

function shouldUseLocalStore(): boolean {
  if (isGoogleSheetsConfigured()) {
    return false;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "Google Sheets is not configured. Set GOOGLE_SHEETS_SPREADSHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, and GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY in production."
    );
  }
  return true;
}

export async function getSheetsClient() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!;
  const rawKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY!;
  const privateKey = rawKey.replace(/\\n/g, "\n");

  const auth = new google.auth.JWT({
    email,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  return google.sheets({ version: "v4", auth });
}

export async function withRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 300 * (attempt + 1)));
      }
    }
  }
  throw lastError;
}

let localStoreLock: Promise<void> = Promise.resolve();

async function withLocalStoreLock<T>(fn: () => Promise<T>): Promise<T> {
  const prev = localStoreLock;
  let release!: () => void;
  localStoreLock = new Promise<void>((resolve) => {
    release = resolve;
  });
  await prev;
  try {
    return await fn();
  } finally {
    release();
  }
}

async function readLocalStore(): Promise<LocalStore> {
  try {
    const raw = await fs.readFile(LOCAL_DATA_FILE, "utf-8");
    return JSON.parse(raw) as LocalStore;
  } catch {
    return { bookings: [], timeline: [] };
  }
}

async function writeLocalStore(store: LocalStore): Promise<void> {
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  await fs.writeFile(LOCAL_DATA_FILE, JSON.stringify(store, null, 2), "utf-8");
}

function rowToBooking(row: string[]): BookingRecord {
  return {
    booking_id: row[0] || "",
    created_at: row[1] || "",
    updated_at: row[2] || "",
    status: (row[3] as BookingStatus) || "Pending",
    property_type: (row[4] as BookingRecord["property_type"]) || "",
    service_category: row[5] || "",
    service_slug: row[6] || "",
    service_name: row[7] || "",
    customer_name: row[8] || "",
    phone: row[9] || "",
    email: row[10] || undefined,
    property_address: row[11] || "",
    preferred_schedule: row[12] || "",
    issue_description: row[13] || "",
    tracking_secret_hash: row[14] || "",
    idempotency_key: row[15] || "",
    source_locale: (row[16] as "bn" | "en") || "bn",
  };
}

function bookingToRow(b: BookingRecord): string[] {
  return [
    b.booking_id,
    b.created_at,
    b.updated_at,
    b.status,
    b.property_type,
    b.service_category,
    b.service_slug,
    b.service_name,
    b.customer_name,
    b.phone,
    b.email || "",
    b.property_address,
    b.preferred_schedule,
    b.issue_description,
    b.tracking_secret_hash,
    b.idempotency_key,
    b.source_locale,
  ];
}

function rowToTimelineEvent(row: string[]): BookingTimelineEvent {
  return {
    event_id: row[0] || "",
    booking_id: row[1] || "",
    status: (row[2] as BookingStatus) || "Pending",
    event_timestamp: row[3] || "",
    actor_type: (row[4] as "system" | "admin") || "system",
    actor_id: row[5] || "system",
    customer_visible_message: row[6] || undefined,
  };
}

function timelineEventToRow(e: BookingTimelineEvent): string[] {
  return [
    e.event_id,
    e.booking_id,
    e.status,
    e.event_timestamp,
    e.actor_type,
    e.actor_id,
    e.customer_visible_message || "",
  ];
}

/**
 * Finds the 1-based sheet row number and booking record by reading only column A first,
 * then fetching only the matching row A{n}:Q{n}.
 */
async function findRow(
  sheets: Awaited<ReturnType<typeof getSheetsClient>>,
  spreadsheetId: string,
  bookingId: string
): Promise<{ rowNumber: number; booking: BookingRecord } | null> {
  const colRes = await withRetry(() =>
    sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${BOOKINGS_SHEET}!A2:A`,
    })
  );

  const ids = (colRes.data.values || []) as string[][];
  const idx = ids.findIndex((r) => r[0] === bookingId);
  if (idx === -1) return null;

  const rowNumber = idx + 2;
  const rowRes = await withRetry(() =>
    sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${BOOKINGS_SHEET}!A${rowNumber}:Q${rowNumber}`,
    })
  );

  const row = (rowRes.data.values?.[0] || []) as string[];
  if (!row[0]) return null;
  return { rowNumber, booking: rowToBooking(row) };
}

export async function listAllBookings(): Promise<BookingRecord[]> {
  if (shouldUseLocalStore()) {
    const store = await readLocalStore();
    return [...store.bookings].sort((a, b) => b.created_at.localeCompare(a.created_at));
  }

  const sheets = await getSheetsClient();
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;
  const res = await withRetry(() =>
    sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${BOOKINGS_SHEET}!A2:Q`,
    })
  );

  const rows = res.data.values || [];
  return rows
    .filter((r) => Boolean(r[0]))
    .map((r) => rowToBooking(r as string[]))
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function listBookingsPaginated(
  page = 1,
  pageSize = 50,
  filters?: { status?: string; q?: string }
): Promise<{
  items: BookingRecord[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}> {
  const safePage = Math.max(1, Math.floor(page));
  const safePageSize = Math.min(200, Math.max(1, Math.floor(pageSize)));
  const all = await listAllBookings();

  const statusFilter = filters?.status?.trim();
  const queryFilter = filters?.q?.trim().toLowerCase();

  const filtered = all.filter((b) => {
    if (statusFilter && statusFilter !== "all" && b.status !== statusFilter) {
      return false;
    }
    if (queryFilter) {
      return (
        b.booking_id.toLowerCase().includes(queryFilter) ||
        b.customer_name.toLowerCase().includes(queryFilter) ||
        b.phone.toLowerCase().includes(queryFilter) ||
        b.service_name.toLowerCase().includes(queryFilter)
      );
    }
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / safePageSize));
  const clampedPage = Math.min(safePage, totalPages);
  const start = (clampedPage - 1) * safePageSize;
  return {
    items: filtered.slice(start, start + safePageSize),
    total,
    page: clampedPage,
    pageSize: safePageSize,
    totalPages,
  };
}

export async function findBookingById(bookingId: string): Promise<BookingRecord | null> {
  if (shouldUseLocalStore()) {
    const store = await readLocalStore();
    return store.bookings.find((b) => b.booking_id === bookingId) || null;
  }

  const sheets = await getSheetsClient();
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;
  const found = await findRow(sheets, spreadsheetId, bookingId);
  return found ? found.booking : null;
}

export async function findBookingByIdempotencyKey(key: string): Promise<BookingRecord | null> {
  if (shouldUseLocalStore()) {
    const store = await readLocalStore();
    return store.bookings.find((b) => b.idempotency_key === key) || null;
  }

  const sheets = await getSheetsClient();
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;

  // Read only column P (idempotency_key)
  const colRes = await withRetry(() =>
    sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${BOOKINGS_SHEET}!P2:P`,
    })
  );

  const keys = (colRes.data.values || []) as string[][];
  const idx = keys.findIndex((r) => r[0] === key);
  if (idx === -1) return null;

  const rowNumber = idx + 2;
  const rowRes = await withRetry(() =>
    sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${BOOKINGS_SHEET}!A${rowNumber}:Q${rowNumber}`,
    })
  );
  const row = (rowRes.data.values?.[0] || []) as string[];
  return row[0] ? rowToBooking(row) : null;
}

export async function getTimelineForBooking(bookingId: string): Promise<BookingTimelineEvent[]> {
  if (shouldUseLocalStore()) {
    const store = await readLocalStore();
    return store.timeline
      .filter((e) => e.booking_id === bookingId)
      .sort((a, b) => a.event_timestamp.localeCompare(b.event_timestamp));
  }

  const sheets = await getSheetsClient();
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;
  // Read only column B (booking_id) first, then batchGet only matching rows
  const colRes = await withRetry(() =>
    sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${TIMELINE_SHEET}!B2:B`,
    })
  );

  const ids = (colRes.data.values || []) as string[][];
  const ranges: string[] = [];
  for (let i = 0; i < ids.length; i++) {
    if (ids[i]?.[0] === bookingId) {
      const rowNum = i + 2;
      ranges.push(`${TIMELINE_SHEET}!A${rowNum}:G${rowNum}`);
    }
  }
  if (ranges.length === 0) return [];

  const batchRes = await withRetry(() =>
    sheets.spreadsheets.values.batchGet({
      spreadsheetId,
      ranges,
    })
  );

  const valueRanges = batchRes.data.valueRanges || [];
  return valueRanges
    .map((vr) => (vr.values?.[0] || []) as string[])
    .filter((r) => Boolean(r[0]))
    .map((r) => rowToTimelineEvent(r))
    .sort((a, b) => a.event_timestamp.localeCompare(b.event_timestamp));
}

export async function createBookingRecord(record: BookingRecord): Promise<void> {
  const initialEvent: BookingTimelineEvent = {
    event_id: generateEventId(),
    booking_id: record.booking_id,
    status: record.status,
    event_timestamp: record.created_at,
    actor_type: "system",
    actor_id: "system",
    customer_visible_message:
      record.source_locale === "bn"
        ? "বুকিং রিকোয়েস্ট সফলভাবে গৃহীত হয়েছে।"
        : "Booking request received and queued for review.",
  };

  if (shouldUseLocalStore()) {
    await withLocalStoreLock(async () => {
      const store = await readLocalStore();
      store.bookings.push(record);
      store.timeline.push(initialEvent);
      await writeLocalStore(store);
    });
    return;
  }

  const sheets = await getSheetsClient();
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;

  await withRetry(() =>
    sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${BOOKINGS_SHEET}!A:Q`,
      valueInputOption: "RAW",
      requestBody: { values: [bookingToRow(record)] },
    })
  );

  await withRetry(() =>
    sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${TIMELINE_SHEET}!A:G`,
      valueInputOption: "RAW",
      requestBody: { values: [timelineEventToRow(initialEvent)] },
    })
  );
}

export async function updateBookingStatusRecord(params: {
  bookingId: string;
  status: BookingStatus;
  actorId: string;
  actorType?: "system" | "admin" | "technician";
  customerVisibleMessage?: string;
}): Promise<BookingRecord | null> {
  const now = new Date().toISOString();
  const event: BookingTimelineEvent = {
    event_id: generateEventId(),
    booking_id: params.bookingId,
    status: params.status,
    event_timestamp: now,
    actor_type: params.actorType ?? "admin",
    actor_id: params.actorId,
    customer_visible_message: params.customerVisibleMessage,
  };

  if (shouldUseLocalStore()) {
    return withLocalStoreLock(async () => {
      const store = await readLocalStore();
      const idx = store.bookings.findIndex((b) => b.booking_id === params.bookingId);
      if (idx === -1) return null;
      store.bookings[idx] = {
        ...store.bookings[idx],
        status: params.status,
        updated_at: now,
      };
      store.timeline.push(event);
      await writeLocalStore(store);
      return store.bookings[idx];
    });
  }

  const sheets = await getSheetsClient();
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;

  let found = await findRow(sheets, spreadsheetId, params.bookingId);
  if (!found) return null;

  // Re-read target row right before writing and verify booking_id still matches; retry once if shifted
  const verifyRes = await withRetry(() =>
    sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${BOOKINGS_SHEET}!A${found!.rowNumber}:Q${found!.rowNumber}`,
    })
  );
  const verifyRow = (verifyRes.data.values?.[0] || []) as string[];
  if (verifyRow[0] !== params.bookingId) {
    found = await findRow(sheets, spreadsheetId, params.bookingId);
    if (!found || found.booking.booking_id !== params.bookingId) {
      throw new Error(`Row mismatch while updating booking ${params.bookingId}`);
    }
  }

  const updated: BookingRecord = {
    ...found.booking,
    status: params.status,
    updated_at: now,
  };

  await withRetry(() =>
    sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${BOOKINGS_SHEET}!A${found.rowNumber}:Q${found.rowNumber}`,
      valueInputOption: "RAW",
      requestBody: { values: [bookingToRow(updated)] },
    })
  );

  await withRetry(() =>
    sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${TIMELINE_SHEET}!A:G`,
      valueInputOption: "RAW",
      requestBody: { values: [timelineEventToRow(event)] },
    })
  );

  return updated;
}
