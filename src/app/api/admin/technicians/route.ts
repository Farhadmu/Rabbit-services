import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth/auth";
import { listAllTechnicians } from "@/lib/technician/store";
import { toPublicTechnician } from "@/types/technician";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const technicians = await listAllTechnicians();
    return NextResponse.json({
      technicians: technicians.map(toPublicTechnician),
    });
  } catch (err) {
    console.error("[GET /api/admin/technicians] error:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json({ error: "Failed to load technicians" }, { status: 500 });
  }
}
