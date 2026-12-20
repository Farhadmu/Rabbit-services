import crypto from "node:crypto";
import { cookies } from "next/headers";

export const TECH_SESSION_COOKIE = "rabbit_tech_session";

interface TechSessionPayload {
  techId: string;
  email: string;
  exp: number;
}

function getSigningSecret(): string {
  const secret = (process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || "").trim();
  if (secret) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET must be configured in production for technician sessions.");
  }
  return "rabbit-dev-technician-secret-key";
}

function signPayload(data: string): string {
  return crypto.createHmac("sha256", getSigningSecret()).update(data).digest("base64url");
}

export function createTechnicianSessionToken(techId: string, email: string): string {
  const payload: TechSessionPayload = {
    techId,
    email,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf-8").toString("base64url");
  const sig = signPayload(encoded);
  return `${encoded}.${sig}`;
}

export function verifyTechnicianSessionToken(token: string): TechSessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;

  const expectedSig = signPayload(encoded);
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf-8")
    ) as TechSessionPayload;
    if (!parsed.techId || !parsed.email || typeof parsed.exp !== "number") {
      return null;
    }
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getTechnicianSession(): Promise<TechSessionPayload | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(TECH_SESSION_COOKIE)?.value;
  if (!raw) return null;
  return verifyTechnicianSessionToken(raw);
}
