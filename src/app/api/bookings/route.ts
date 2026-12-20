import { NextRequest, NextResponse } from "next/server";
import { getCategoryById, getServiceBySlug } from "@/config/services";
import {
  createBookingRecord,
  findBookingById,
  findBookingByIdempotencyKey,
} from "@/lib/google-sheets/repository";
import {
  checkRateLimit,
  generateUniqueBookingId,
  getClientIp,
  hashTrackingSecret,
} from "@/lib/security/booking-security";
import { createBookingSchema } from "@/lib/validation/booking";
import type { BookingRecord } from "@/types/booking";

const inFlightBookings = new Map<
  string,
  Promise<{ booking_id: string; status: string; service_name: string }>
>();

async function verifyTurnstileToken(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    // Skip in development when keys are not configured; require in production
    return process.env.NODE_ENV !== "production";
  }

  if (!token) return false;

  try {
    const form = new URLSearchParams();
    form.set("secret", secret);
    form.set("response", token);
    if (ip !== "unknown") form.set("remoteip", ip);

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rate = await checkRateLimit(`booking:${ip}`, 10, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many booking attempts. Please wait a moment and try again." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    // Honeypot check: silently return fake 200 without saving
    if (body && typeof body === "object" && typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        {
          booking_id: "RS-000000",
          status: "Pending",
          service_name: "Service",
        },
        { status: 200 }
      );
    }

    const turnstileOk = await verifyTurnstileToken(
      typeof body?.turnstile_token === "string" ? body.turnstile_token : undefined,
      ip
    );
    if (!turnstileOk) {
      return NextResponse.json(
        { error: "Spam verification failed. Please complete the verification and try again." },
        { status: 400 }
      );
    }

    const parsed = createBookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const service = getServiceBySlug(data.service_slug);
    if (!service) {
      return NextResponse.json({ error: "Selected service is not valid." }, { status: 400 });
    }
    const category = getCategoryById(service.categoryId);

    // Idempotency protection (with in-flight deduplication for concurrent retries)
    const inflight = inFlightBookings.get(data.idempotency_key);
    if (inflight) {
      const result = await inflight;
      return NextResponse.json(result, { status: 200 });
    }

    const existing = await findBookingByIdempotencyKey(data.idempotency_key);
    if (existing) {
      return NextResponse.json(
        {
          booking_id: existing.booking_id,
          status: existing.status,
          service_name: existing.service_name,
        },
        { status: 200 }
      );
    }

    const work = (async () => {
      // Generate unique non-sequential Booking ID with collision check
      let bookingId = "";
      for (let attempt = 0; attempt < 5; attempt++) {
        const candidate = generateUniqueBookingId();
        const collision = await findBookingById(candidate);
        if (!collision) {
          bookingId = candidate;
          break;
        }
      }
      if (!bookingId) {
        throw new Error("Failed to generate a unique Booking ID after 5 attempts.");
      }

      const now = new Date().toISOString();
      const record: BookingRecord = {
        booking_id: bookingId,
        created_at: now,
        updated_at: now,
        status: "Pending",
        property_type: data.property_type,
        service_category: category?.title.en || service.categoryId,
        service_slug: service.slug,
        service_name: service.title.en,
        customer_name: data.customer_name,
        phone: data.phone,
        email: data.email || undefined,
        property_address: data.property_address,
        preferred_schedule: data.preferred_schedule,
        issue_description: data.issue_description,
        tracking_secret_hash: hashTrackingSecret(bookingId, data.phone),
        idempotency_key: data.idempotency_key,
        source_locale: data.source_locale,
      };

      await createBookingRecord(record);

      return {
        booking_id: record.booking_id,
        status: record.status,
        service_name: record.service_name,
      };
    })();

    inFlightBookings.set(data.idempotency_key, work);
    try {
      const result = await work;
      return NextResponse.json(result, { status: 201 });
    } finally {
      inFlightBookings.delete(data.idempotency_key);
    }
  } catch (err) {
    console.error("[POST /api/bookings] error:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json(
      { error: "Unable to process booking right now. Please try again." },
      { status: 500 }
    );
  }
}
