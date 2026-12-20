import { NextResponse } from "next/server";
import { listAllBookings } from "@/lib/google-sheets/repository";
import { getTechnicianSession } from "@/lib/technician/session";
import { findTechnicianById, getJobAssignments } from "@/lib/technician/store";
import { toAdminView } from "@/types/booking";

export async function GET() {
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
        { error: "Account verification pending. Jobs are accessible once approved by an admin." },
        { status: 403 }
      );
    }

    const [bookings, assignments] = await Promise.all([
      listAllBookings(),
      getJobAssignments(),
    ]);

    const items = bookings.map((b) => ({
      ...toAdminView(b),
      assignedTechnicianId: assignments[b.booking_id] || null,
    }));

    return NextResponse.json({
      jobs: items,
      technicianId: session.techId,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to load technician jobs." },
      { status: 500 }
    );
  }
}
