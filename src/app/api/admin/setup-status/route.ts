import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export function GET() {
  const configured = Boolean(
    process.env.AUTH_SECRET && process.env.ADMIN_ALLOWED_EMAILS && process.env.ADMIN_PASSWORD_HASH
  );
  return NextResponse.json({ configured });
}
