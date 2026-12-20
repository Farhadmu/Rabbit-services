import { NextResponse } from "next/server";
import { TECH_SESSION_COOKIE } from "@/lib/technician/session";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(TECH_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
