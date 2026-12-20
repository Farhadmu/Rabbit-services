import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyPassword } from "@/lib/auth/password";
import { checkRateLimit, getClientIp } from "@/lib/security/booking-security";
import {
  createTechnicianSessionToken,
  TECH_SESSION_COOKIE,
} from "@/lib/technician/session";
import { findTechnicianByIdentifier } from "@/lib/technician/store";
import { toPublicTechnician } from "@/types/technician";

const loginSchema = z.object({
  identifier: z.string().trim().min(1),
  password: z.string().min(1),
});

export async function POST(req: Request) {
  try {
    const raw = await req.json().catch(() => null);
    if (!raw || typeof raw !== "object") {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const parsed = loginSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Technician ID/Email/Phone and password are required." },
        { status: 400 }
      );
    }

    const { identifier, password } = parsed.data;
    const ip = getClientIp(req);
    const rateKey = `tech-login:${identifier.toLowerCase()}:${ip}`;

    const rate = await checkRateLimit(rateKey, 5, 15 * 60_000, { peekOnly: true });
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many login attempts. Please try again later." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const tech = await findTechnicianByIdentifier(identifier);
    if (!tech || !verifyPassword(password, tech.passwordHash)) {
      await checkRateLimit(rateKey, 5, 15 * 60_000);
      return NextResponse.json(
        { error: "Invalid technician credentials." },
        { status: 401 }
      );
    }

    if (tech.status === "suspended") {
      return NextResponse.json(
        { error: "This technician account has been suspended." },
        { status: 403 }
      );
    }

    const token = createTechnicianSessionToken(tech.id, tech.email);
    const res = NextResponse.json({ technician: toPublicTechnician(tech) });
    res.cookies.set(TECH_SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Unable to sign in." }, { status: 500 });
  }
}
