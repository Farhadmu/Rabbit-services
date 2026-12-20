import fs from "node:fs/promises";
import path from "node:path";
import { hashPassword } from "@/lib/auth/password";
import {
  getSheetsClient,
  isGoogleSheetsConfigured,
  withRetry,
} from "@/lib/google-sheets/repository";
import { normalizeBdPhone } from "@/lib/phone";
import type {
  TechnicianAccountStatus,
  TechnicianAvailability,
  TechnicianProfile,
} from "@/types/technician";

const LOCAL_DATA_DIR = path.join(process.cwd(), ".data");
const TECH_DATA_FILE = path.join(LOCAL_DATA_DIR, "technicians.json");

const TECHNICIANS_SHEET = "Technicians";
const ASSIGNMENTS_SHEET = "JobAssignments";

const TECH_HEADERS = [
  "id",
  "name",
  "phone",
  "email",
  "passwordHash",
  "skills",
  "areas",
  "experienceYears",
  "bio",
  "availability",
  "workingDays",
  "workingHours",
  "status",
  "createdAt",
  "updatedAt",
];

const ASSIGNMENT_HEADERS = ["booking_id", "technician_id", "assigned_at"];

interface TechnicianStoreData {
  technicians: TechnicianProfile[];
  assignments: Record<string, string>; // booking_id -> technicianId
}

let memoryFallback: TechnicianStoreData | null = null;
let techStoreLock: Promise<void> = Promise.resolve();
let sheetsEnsured = false;

async function withTechStoreLock<T>(fn: () => Promise<T>): Promise<T> {
  const prev = techStoreLock;
  let release!: () => void;
  techStoreLock = new Promise<void>((resolve) => {
    release = resolve;
  });
  await prev;
  try {
    return await fn();
  } finally {
    release();
  }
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

async function ensureTechnicianSheets(
  sheets: Awaited<ReturnType<typeof getSheetsClient>>,
  spreadsheetId: string
): Promise<void> {
  if (sheetsEnsured) return;

  const meta = await withRetry(() =>
    sheets.spreadsheets.get({
      spreadsheetId,
      fields: "sheets.properties.title",
    })
  );

  const existingTitles = new Set(
    (meta.data.sheets || [])
      .map((s) => s.properties?.title)
      .filter((t): t is string => Boolean(t))
  );

  const requests: Array<{ addSheet: { properties: { title: string } } }> = [];
  if (!existingTitles.has(TECHNICIANS_SHEET)) {
    requests.push({ addSheet: { properties: { title: TECHNICIANS_SHEET } } });
  }
  if (!existingTitles.has(ASSIGNMENTS_SHEET)) {
    requests.push({ addSheet: { properties: { title: ASSIGNMENTS_SHEET } } });
  }

  if (requests.length > 0) {
    await withRetry(() =>
      sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: { requests },
      })
    );

    if (!existingTitles.has(TECHNICIANS_SHEET)) {
      await withRetry(() =>
        sheets.spreadsheets.values.update({
          spreadsheetId,
          range: `${TECHNICIANS_SHEET}!A1:O1`,
          valueInputOption: "RAW",
          requestBody: { values: [TECH_HEADERS] },
        })
      );
    }

    if (!existingTitles.has(ASSIGNMENTS_SHEET)) {
      await withRetry(() =>
        sheets.spreadsheets.values.update({
          spreadsheetId,
          range: `${ASSIGNMENTS_SHEET}!A1:C1`,
          valueInputOption: "RAW",
          requestBody: { values: [ASSIGNMENT_HEADERS] },
        })
      );
    }
  }

  sheetsEnsured = true;
}

function parseJsonArray(raw: string | undefined, fallback: string[] = []): string[] {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : fallback;
  } catch {
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
}

function rowToTechnician(row: string[]): TechnicianProfile {
  return {
    id: row[0] || "",
    name: row[1] || "",
    phone: row[2] || "",
    email: row[3] || "",
    passwordHash: row[4] || "",
    skills: parseJsonArray(row[5]),
    areas: parseJsonArray(row[6]),
    experienceYears: Number(row[7]) || 0,
    bio: row[8] || "",
    availability: (row[9] as TechnicianAvailability) || "available",
    workingDays: parseJsonArray(row[10], ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"]),
    workingHours: row[11] || "9:00 AM - 8:00 PM",
    status: (row[12] as TechnicianAccountStatus) || "pending",
    createdAt: row[13] || "",
    updatedAt: row[14] || "",
  };
}

function technicianToRow(t: TechnicianProfile): string[] {
  return [
    t.id,
    t.name,
    t.phone,
    t.email,
    t.passwordHash,
    JSON.stringify(t.skills),
    JSON.stringify(t.areas),
    String(t.experienceYears),
    t.bio,
    t.availability,
    JSON.stringify(t.workingDays),
    t.workingHours,
    t.status,
    t.createdAt,
    t.updatedAt,
  ];
}

function buildSeedData(): TechnicianStoreData {
  // Never seed demo technician accounts in production
  if (process.env.NODE_ENV === "production") {
    return { technicians: [], assignments: {} };
  }
  const now = new Date().toISOString();
  return {
    technicians: [
      {
        id: "TECH-101",
        name: "Md. Arif Hossain",
        phone: "01711000101",
        email: "tech@rabbitservice.bd",
        passwordHash: hashPassword("rabbit1234"),
        skills: ["ac-servicing-repair", "refrigerator-freezer-repair", "electrical-servicing"],
        areas: ["Rampura", "Badda", "Banasree", "Khilgaon"],
        experienceYears: 6,
        bio: "Senior AC, refrigeration, and residential electrical specialist serving Rampura, Badda, and nearby Dhaka zones.",
        availability: "available",
        workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
        workingHours: "9:00 AM - 8:00 PM",
        status: "active",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "TECH-102",
        name: "Md. Kamrul Islam",
        phone: "01711000102",
        email: "kamrul@rabbitservice.bd",
        passwordHash: hashPassword("rabbit1234"),
        skills: ["plumbing-water-line-repair", "sanitary-fittings-repair", "water-purifier-servicing"],
        areas: ["Mirpur", "Uttara", "Dhanmondi", "Mohammadpur"],
        experienceYears: 5,
        bio: "Plumbing, sanitary fittings, and water purifier installation & maintenance technician.",
        availability: "available",
        workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
        workingHours: "8:30 AM - 7:30 PM",
        status: "active",
        createdAt: now,
        updatedAt: now,
      },
    ],
    assignments: {},
  };
}

async function readLocalStore(): Promise<TechnicianStoreData> {
  try {
    const raw = await fs.readFile(TECH_DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as TechnicianStoreData;
    if (!Array.isArray(parsed.technicians)) {
      const seeded = buildSeedData();
      await writeLocalStore(seeded);
      return seeded;
    }
    return {
      technicians: parsed.technicians,
      assignments: parsed.assignments || {},
    };
  } catch {
    if (memoryFallback) return memoryFallback;
    const seeded = buildSeedData();
    await writeLocalStore(seeded);
    return seeded;
  }
}

async function writeLocalStore(data: TechnicianStoreData): Promise<void> {
  memoryFallback = data;
  try {
    await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
    await fs.writeFile(TECH_DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch {
    // Fallback to in-memory store if filesystem is read-only
  }
}

function nextTechnicianId(existing: TechnicianProfile[]): string {
  let maxNum = 100;
  for (const t of existing) {
    const match = /^TECH-(\d+)$/i.exec(t.id);
    if (match) {
      const n = Number(match[1]);
      if (n > maxNum) maxNum = n;
    }
  }
  return `TECH-${maxNum + 1}`;
}

export async function listAllTechnicians(): Promise<TechnicianProfile[]> {
  if (shouldUseLocalStore()) {
    const store = await readLocalStore();
    return [...store.technicians].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  const sheets = await getSheetsClient();
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;
  await ensureTechnicianSheets(sheets, spreadsheetId);

  const res = await withRetry(() =>
    sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${TECHNICIANS_SHEET}!A2:O`,
    })
  );

  const rows = (res.data.values || []) as string[][];
  return rows
    .filter((r) => Boolean(r[0]))
    .map(rowToTechnician)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function findTechnicianByIdentifier(
  identifier: string
): Promise<TechnicianProfile | null> {
  const q = identifier.trim().toLowerCase();
  if (!q) return null;

  const qPhone = normalizeBdPhone(q).replace(/\D/g, "");
  const list = await listAllTechnicians();

  return (
    list.find((t) => {
      if (t.id.toLowerCase() === q || t.email.toLowerCase() === q) {
        return true;
      }
      if (qPhone.length >= 8) {
        const tPhone = normalizeBdPhone(t.phone).replace(/\D/g, "");
        return tPhone.length >= 8 && tPhone === qPhone;
      }
      return false;
    }) || null
  );
}

export async function findTechnicianById(id: string): Promise<TechnicianProfile | null> {
  const list = await listAllTechnicians();
  return list.find((t) => t.id === id) || null;
}

export async function createTechnician(params: {
  name: string;
  phone: string;
  email: string;
  password: string;
  skills: string[];
  areas: string[];
  experienceYears: number;
  bio: string;
}): Promise<TechnicianProfile> {
  const normalizedPhone = normalizeBdPhone(params.phone);
  const now = new Date().toISOString();

  if (shouldUseLocalStore()) {
    return withTechStoreLock(async () => {
      const store = await readLocalStore();
      const profile: TechnicianProfile = {
        id: nextTechnicianId(store.technicians),
        name: params.name.trim(),
        phone: normalizedPhone,
        email: params.email.trim().toLowerCase(),
        passwordHash: hashPassword(params.password),
        skills: params.skills,
        areas: params.areas,
        experienceYears: params.experienceYears,
        bio: params.bio.trim(),
        availability: "available",
        workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
        workingHours: "9:00 AM - 8:00 PM",
        status: "pending",
        createdAt: now,
        updatedAt: now,
      };
      store.technicians.push(profile);
      await writeLocalStore(store);
      return profile;
    });
  }

  const sheets = await getSheetsClient();
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;
  await ensureTechnicianSheets(sheets, spreadsheetId);

  const existing = await listAllTechnicians();
  const profile: TechnicianProfile = {
    id: nextTechnicianId(existing),
    name: params.name.trim(),
    phone: normalizedPhone,
    email: params.email.trim().toLowerCase(),
    passwordHash: hashPassword(params.password),
    skills: params.skills,
    areas: params.areas,
    experienceYears: params.experienceYears,
    bio: params.bio.trim(),
    availability: "available",
    workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
    workingHours: "9:00 AM - 8:00 PM",
    status: "pending",
    createdAt: now,
    updatedAt: now,
  };

  await withRetry(() =>
    sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${TECHNICIANS_SHEET}!A:O`,
      valueInputOption: "RAW",
      requestBody: { values: [technicianToRow(profile)] },
    })
  );

  return profile;
}

async function mutateTechnician(
  id: string,
  mutator: (current: TechnicianProfile) => TechnicianProfile
): Promise<TechnicianProfile | null> {
  if (shouldUseLocalStore()) {
    return withTechStoreLock(async () => {
      const store = await readLocalStore();
      const idx = store.technicians.findIndex((t) => t.id === id);
      if (idx === -1) return null;
      store.technicians[idx] = mutator(store.technicians[idx]);
      await writeLocalStore(store);
      return store.technicians[idx];
    });
  }

  const sheets = await getSheetsClient();
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;
  await ensureTechnicianSheets(sheets, spreadsheetId);

  const colRes = await withRetry(() =>
    sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${TECHNICIANS_SHEET}!A2:A`,
    })
  );
  const ids = (colRes.data.values || []) as string[][];
  const idx = ids.findIndex((r) => r[0] === id);
  if (idx === -1) return null;

  const rowNumber = idx + 2;
  const rowRes = await withRetry(() =>
    sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${TECHNICIANS_SHEET}!A${rowNumber}:O${rowNumber}`,
    })
  );
  const row = (rowRes.data.values?.[0] || []) as string[];
  if (row[0] !== id) return null;

  const updated = mutator(rowToTechnician(row));
  await withRetry(() =>
    sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${TECHNICIANS_SHEET}!A${rowNumber}:O${rowNumber}`,
      valueInputOption: "RAW",
      requestBody: { values: [technicianToRow(updated)] },
    })
  );
  return updated;
}

export async function updateTechnicianProfile(
  id: string,
  updates: Partial<
    Pick<
      TechnicianProfile,
      | "name"
      | "phone"
      | "skills"
      | "areas"
      | "experienceYears"
      | "bio"
      | "availability"
      | "workingDays"
      | "workingHours"
    >
  >
): Promise<TechnicianProfile | null> {
  const cleanUpdates = { ...updates };
  if (cleanUpdates.phone) {
    cleanUpdates.phone = normalizeBdPhone(cleanUpdates.phone);
  }
  return mutateTechnician(id, (current) => ({
    ...current,
    ...cleanUpdates,
    updatedAt: new Date().toISOString(),
  }));
}

export async function updateTechnicianStatus(
  id: string,
  status: TechnicianAccountStatus
): Promise<TechnicianProfile | null> {
  return mutateTechnician(id, (current) => ({
    ...current,
    status,
    updatedAt: new Date().toISOString(),
  }));
}

export async function getJobAssignments(): Promise<Record<string, string>> {
  if (shouldUseLocalStore()) {
    const store = await readLocalStore();
    return { ...store.assignments };
  }

  const sheets = await getSheetsClient();
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;
  await ensureTechnicianSheets(sheets, spreadsheetId);

  const res = await withRetry(() =>
    sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${ASSIGNMENTS_SHEET}!A2:B`,
    })
  );

  const rows = (res.data.values || []) as string[][];
  const map: Record<string, string> = {};
  for (const r of rows) {
    if (r[0] && r[1]) {
      map[r[0]] = r[1];
    }
  }
  return map;
}

export async function assignJobToTechnician(
  bookingId: string,
  technicianId: string
): Promise<void> {
  if (shouldUseLocalStore()) {
    await withTechStoreLock(async () => {
      const store = await readLocalStore();
      store.assignments[bookingId] = technicianId;
      await writeLocalStore(store);
    });
    return;
  }

  const sheets = await getSheetsClient();
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID!;
  await ensureTechnicianSheets(sheets, spreadsheetId);

  const colRes = await withRetry(() =>
    sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${ASSIGNMENTS_SHEET}!A2:A`,
    })
  );
  const ids = (colRes.data.values || []) as string[][];
  const idx = ids.findIndex((r) => r[0] === bookingId);
  const now = new Date().toISOString();

  if (idx !== -1) {
    const rowNumber = idx + 2;
    await withRetry(() =>
      sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${ASSIGNMENTS_SHEET}!A${rowNumber}:C${rowNumber}`,
        valueInputOption: "RAW",
        requestBody: { values: [[bookingId, technicianId, now]] },
      })
    );
  } else {
    await withRetry(() =>
      sheets.spreadsheets.values.append({
        spreadsheetId,
        range: `${ASSIGNMENTS_SHEET}!A:C`,
        valueInputOption: "RAW",
        requestBody: { values: [[bookingId, technicianId, now]] },
      })
    );
  }
}
