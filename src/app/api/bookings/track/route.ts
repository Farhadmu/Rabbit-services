import { NextRequest, NextResponse } from "next/server";
import { findBookingById, getTimelineForBooking } from "@/lib/google-sheets/repository";
import { checkRateLimit, getClientIp, verifyTrackingSecret } from "@/lib/security/booking-security";
import { trackBookingSchema } from "@/lib/validation/booking";
import type { PublicBookingTrackingView } from "@/types/booking";

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rate = await checkRateLimit(`track:${ip}`, 15, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many tracking requests. Please try again shortly." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }
    const parsed = trackBookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide a valid Booking ID and 11-digit mobile number." },
        { status: 400 }
      );
    }

    const { booking_id, phone } = parsed.data;
    const booking = await findBookingById(booking_id);

    if (!booking || !verifyTrackingSecret(booking_id, phone, booking.tracking_secret_hash)) {
      return NextResponse.json(
        { error: "No matching booking found." },
        { status: 404 }
      );
    }

    const events = await getTimelineForBooking(booking.booking_id);

    const safeView: PublicBookingTrackingView = {
      booking_id: booking.booking_id,
      status: booking.status,
      service_name: booking.service_name,
      service_category: booking.service_category,
      created_at: booking.created_at,
      updated_at: booking.updated_at,
      timeline: events.map((e) => ({
        event_id: e.event_id,
        status: e.status,
        event_timestamp: e.event_timestamp,
        customer_visible_message: e.customer_visible_message,
      })),
    };

    return NextResponse.json(safeView, { status: 200 });
  } catch (err) {
    console.error("[POST /api/bookings/track] error:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json(
      { error: "Unable to look up booking right now." },
      { status: 500 }
    );
  }
}
