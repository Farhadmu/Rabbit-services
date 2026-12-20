import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminSession } from "@/lib/auth/auth";
import { updateTechnicianStatus } from "@/lib/technician/store";
import { toPublicTechnician } from "@/types/technician";

const statusSchema = z.object({
  status: z.enum(["active", "pending", "suspended"]),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminSession();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const raw = await req.json().catch(() => null);
    if (!raw || typeof raw !== "object") {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const parsed = statusSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid technician status" }, { status: 400 });
    }

    const updated = await updateTechnicianStatus(decodeURIComponent(id), parsed.data.status);
    if (!updated) {
      return NextResponse.json({ error: "Technician not found" }, { status: 404 });
    }

    return NextResponse.json({ technician: toPublicTechnician(updated) });
  } catch (err) {
    console.error(
      "[PATCH /api/admin/technicians/[id]/status] error:",
      err instanceof Error ? err.message : "unknown"
    );
    return NextResponse.json({ error: "Failed to update technician status" }, { status: 500 });
  }
}
