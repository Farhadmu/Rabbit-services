import { NextResponse } from "next/server";
import { z } from "zod";
import {
  findBookingById,
  updateBookingStatusRecord,
} from "@/lib/google-sheets/repository";
import { getTechnicianSession } from "@/lib/technician/session";
import {
  assignJobToTechnician,
  findTechnicianById,
  getJobAssignments,
} from "@/lib/technician/store";
import {
  BOOKING_STATUSES,
  isStatusTransitionAllowed,
  toAdminView,
} from "@/types/booking";

const techJobPatchSchema = z.object({
  status: z.enum(BOOKING_STATUSES).optional(),
  claim: z.boolean().optional(),
  note: z.string().trim().max(300).optional(),
});

const TECHNICIAN_ALLOWED_TARGET_STATUSES = new Set([
  "Approved",
  "In Progress",
  "Completed",
]);

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getTechnicianSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const tech = await findTechnicianById(session.techId);
    if (!tech) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (tech.status !== "active") {
      return NextResponse.json(
        { error: "Your account must be verified by an admin before managing jobs." },
        { status: 403 }
      );
    }

    const { id: rawId } = await context.params;
    const id = decodeURIComponent(rawId);
    const raw = await req.json().catch(() => null);
    if (!raw || typeof raw !== "object") {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const parsed = techJobPatchSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid job update payload." }, { status: 400 });
    }

    const body = parsed.data;
    if (!body.claim && !body.status) {
      return NextResponse.json({ error: "No update action specified." }, { status: 400 });
    }

    const [existing, assignments] = await Promise.all([
      findBookingById(id),
      getJobAssignments(),
    ]);

    if (!existing) {
      return NextResponse.json({ error: "Job not found." }, { status: 404 });
    }

    const currentAssignee = assignments[id] || null;

    if (body.claim) {
      if (currentAssignee && currentAssignee !== session.techId) {
        return NextResponse.json(
          { error: "This job is already assigned to another technician." },
          { status: 409 }
        );
      }
      if (existing.status === "Completed" || existing.status === "Cancelled") {
        return NextResponse.json(
          { error: "Cannot claim a completed or cancelled job." },
          { status: 409 }
        );
      }
    } else if (currentAssignee !== session.techId) {
      return NextResponse.json(
        { error: "You can only update jobs assigned to you." },
        { status: 403 }
      );
    }

    // Validate status transition BEFORE mutating assignment
    if (body.status) {
      if (!TECHNICIAN_ALLOWED_TARGET_STATUSES.has(body.status)) {
        return NextResponse.json(
          { error: `Technicians cannot set status to ${body.status}.` },
          { status: 403 }
        );
      }
      if (!isStatusTransitionAllowed(existing.status, body.status)) {
        return NextResponse.json(
          { error: `Cannot transition from ${existing.status} to ${body.status}.` },
          { status: 409 }
        );
      }
    }

    let finalAssignee = currentAssignee;
    if (body.claim && currentAssignee !== session.techId) {
      await assignJobToTechnician(id, session.techId);
      finalAssignee = session.techId;
    }

    if (body.status) {
      const updated = await updateBookingStatusRecord({
        bookingId: id,
        status: body.status,
        actorId: session.techId,
        actorType: "technician",
        customerVisibleMessage:
          body.note || `Updated by Technician ${session.techId} to ${body.status}`,
      });

      if (!updated) {
        return NextResponse.json({ error: "Job not found." }, { status: 404 });
      }

      return NextResponse.json({
        job: {
          ...toAdminView(updated),
          assignedTechnicianId: finalAssignee,
        },
      });
    }

    return NextResponse.json({
      job: {
        ...toAdminView(existing),
        assignedTechnicianId: finalAssignee,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to update job status." },
      { status: 500 }
    );
  }
}
