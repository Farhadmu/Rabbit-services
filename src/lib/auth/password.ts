import crypto from "node:crypto";

/**
 * Hashes a plaintext password using scrypt into `scrypt:<saltHex>:<hashHex>`.
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16);
  const derived = crypto.scryptSync(password, salt, 64);
  return `scrypt:${salt.toString("hex")}:${derived.toString("hex")}`;
}

/**
 * Verifies a plaintext password against a stored `scrypt:<saltHex>:<hashHex>` string.
 */
export function verifyPassword(password: string, stored: string): boolean {
  if (!password || !stored) return false;
  const parts = stored.trim().split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }

  const [, saltHex, hashHex] = parts;
  if (!saltHex || !hashHex) return false;

  try {
    const salt = Buffer.from(saltHex, "hex");
    const expectedHash = Buffer.from(hashHex, "hex");
    if (salt.length === 0 || expectedHash.length !== 64) {
      return false;
    }

    const derived = crypto.scryptSync(password, salt, 64);
    return crypto.timingSafeEqual(derived, expectedHash);
  } catch {
    return false;
  }
}
