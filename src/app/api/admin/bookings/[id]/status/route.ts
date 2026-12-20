import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth/auth";
import { findBookingById, updateBookingStatusRecord } from "@/lib/google-sheets/repository";
import { updateStatusSchema } from "@/lib/validation/booking";
import { isStatusTransitionAllowed } from "@/types/booking";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminSession();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id: rawId } = await context.params;
    const id = decodeURIComponent(rawId);
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }
    const parsed = updateStatusSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid status payload", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const existing = await findBookingById(id);
    if (!existing) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    if (!isStatusTransitionAllowed(existing.status, parsed.data.status)) {
      return NextResponse.json(
        { error: `Invalid status transition from ${existing.status} to ${parsed.data.status}` },
        { status: 409 }
      );
    }

    const updated = await updateBookingStatusRecord({
      bookingId: id,
      status: parsed.data.status,
      actorId: session.user.email,
      customerVisibleMessage: parsed.data.customer_visible_message,
    });

    if (!updated) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    return NextResponse.json(
      {
        booking_id: updated.booking_id,
        status: updated.status,
        updated_at: updated.updated_at,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[PATCH /api/admin/bookings/[id]/status] error:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json({ error: "Failed to update booking status" }, { status: 500 });
  }
}
