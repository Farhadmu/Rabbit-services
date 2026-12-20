import { NextResponse } from "next/server";
import { z } from "zod";
import { isValidBdPhone, normalizeBdPhone } from "@/lib/phone";
import { getTechnicianSession } from "@/lib/technician/session";
import {
  findTechnicianById,
  findTechnicianByIdentifier,
  updateTechnicianProfile,
} from "@/lib/technician/store";
import { toPublicTechnician } from "@/types/technician";

const updateSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  phone: z
    .string()
    .trim()
    .transform(normalizeBdPhone)
    .refine((val) => isValidBdPhone(val), {
      message: "Enter a valid 11-digit Bangladeshi mobile number",
    })
    .optional(),
  skills: z.array(z.string().trim().min(1)).min(1).optional(),
  areas: z.array(z.string().trim().min(1)).min(1).optional(),
  experienceYears: z.number().min(0).max(50).optional(),
  bio: z.string().trim().max(600).optional(),
  availability: z.enum(["available", "busy", "offline"]).optional(),
  workingDays: z.array(z.string().trim().min(1)).optional(),
  workingHours: z.string().trim().max(80).optional(),
});

export async function GET() {
  const session = await getTechnicianSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const tech = await findTechnicianById(session.techId);
  if (!tech) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ technician: toPublicTechnician(tech) });
}

export async function PATCH(req: Request) {
  const session = await getTechnicianSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const current = await findTechnicianById(session.techId);
    if (!current) {
      return NextResponse.json({ error: "Technician not found." }, { status: 404 });
    }
    if (current.status === "suspended") {
      return NextResponse.json(
        { error: "This technician account has been suspended." },
        { status: 403 }
      );
    }

    const raw = await req.json().catch(() => null);
    if (!raw || typeof raw !== "object") {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const parsed = updateSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid profile data." }, { status: 400 });
    }

    if (parsed.data.phone) {
      const existingOwner = await findTechnicianByIdentifier(parsed.data.phone);
      if (existingOwner && existingOwner.id !== session.techId) {
        return NextResponse.json(
          { error: "This phone number is already used by another technician." },
          { status: 409 }
        );
      }
    }

    const updated = await updateTechnicianProfile(session.techId, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Technician not found." }, { status: 404 });
    }

    return NextResponse.json({ technician: toPublicTechnician(updated) });
  } catch {
    return NextResponse.json({ error: "Failed to update profile." }, { status: 500 });
  }
}
