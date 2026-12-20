import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { SERVICE_CATEGORIES, SERVICES, TEAM_MEMBERS } from "@/config/services";
import { verifyPassword } from "@/lib/auth/password";
import { getServerEnv } from "@/lib/env";
import { normalizeBdPhone, toEnglishDigits } from "@/lib/phone";
import {
  checkRateLimit,
  getClientIp,
  hashTrackingSecret,
  verifyTrackingSecret,
} from "@/lib/security/booking-security";
import {
  createBookingSchema,
  escapeCsvCell,
  trackBookingSchema,
  updateStatusSchema,
} from "@/lib/validation/booking";
import {
  createTechnicianSessionToken,
  verifyTechnicianSessionToken,
} from "@/lib/technician/session";
import {
  isStatusTransitionAllowed,
  toAdminView,
  type BookingRecord,
} from "@/types/booking";

describe("phone normalization", () => {
  it("converts Bengali digits and normalizes +880, 880, and 01 formats", () => {
    expect(toEnglishDigits("০১৭১২৩৪৫৬৭৮")).toBe("01712345678");
    expect(normalizeBdPhone("০১৭১২-৩৪৫৬৭৮")).toBe("01712345678");
    expect(normalizeBdPhone("+8801712345678")).toBe("01712345678");
    expect(normalizeBdPhone("8801712345678")).toBe("01712345678");
    expect(normalizeBdPhone("01712345678")).toBe("01712345678");
  });
});

describe("validation schemas & CSV escaping", () => {
  it("validates createBookingSchema with Bengali phone digits", () => {
    const parsed = createBookingSchema.safeParse({
      service_slug: "ac-servicing-repair",
      customer_name: "Test Customer",
      phone: "০১৭১২৩৪৫৬৭৮",
      email: "",
      property_address: "House 12, Rampura, Dhaka",
      preferred_schedule: "Tomorrow 11 AM",
      issue_description: "AC cooling is very weak",
      idempotency_key: "idem-key-12345678",
      source_locale: "bn",
    });
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.phone).toBe("01712345678");
    }
  });

  it("validates trackBookingSchema with Bengali digits", () => {
    const parsed = trackBookingSchema.safeParse({
      booking_id: "RS-8F3K2A",
      phone: "০১৭১২৩৪৫৬৭৮",
    });
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.phone).toBe("01712345678");
    }
  });

  it("neutralizes spreadsheet formula prefixes in escapeCsvCell", () => {
    expect(escapeCsvCell("=SUM(A1)")).toBe("'=SUM(A1)");
    expect(escapeCsvCell("+cmd")).toBe("'+cmd");
    expect(escapeCsvCell("-1")).toBe("'-1");
    expect(escapeCsvCell("@hack")).toBe("'@hack");
    expect(escapeCsvCell("normal text")).toBe("normal text");
  });
});

describe("tracking secret hashing", () => {
  it("verifies matching booking_id and phone and rejects mismatches", () => {
    const hash = hashTrackingSecret("RS-8F3K2A", "01712345678");
    expect(verifyTrackingSecret("RS-8F3K2A", "01712345678", hash)).toBe(true);
    expect(verifyTrackingSecret("RS-8F3K2A", "01812345678", hash)).toBe(false);
    expect(verifyTrackingSecret("RS-WRONG1", "01712345678", hash)).toBe(false);
  });
});

describe("in-memory rate limiter", () => {
  it("allows up to maxRequests and blocks subsequent calls", async () => {
    const key = `test-rl-${Date.now()}-${Math.random()}`;
    expect((await checkRateLimit(key, 2, 60_000)).allowed).toBe(true);
    expect((await checkRateLimit(key, 2, 60_000)).allowed).toBe(true);
    const blocked = await checkRateLimit(key, 2, 60_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSec).toBeGreaterThan(0);
  });
});

describe("scrypt password verification", () => {
  it("verifies valid scrypt:salt:hash and rejects invalid passwords or formats", () => {
    const saltHex = crypto.randomBytes(16).toString("hex");
    const hashHex = crypto.scryptSync("SecretPass123!", Buffer.from(saltHex, "hex"), 64).toString("hex");
    const stored = `scrypt:${saltHex}:${hashHex}`;

    expect(verifyPassword("SecretPass123!", stored)).toBe(true);
    expect(verifyPassword("WrongPass", stored)).toBe(false);
    expect(verifyPassword("SecretPass123!", "sha256:invalid:format")).toBe(false);
  });
});

describe("toAdminView", () => {
  it("strips tracking_secret_hash and idempotency_key", () => {
    const full: BookingRecord = {
      booking_id: "RS-ABC123",
      created_at: "2026-01-01T00:00:00.000Z",
      updated_at: "2026-01-01T00:00:00.000Z",
      status: "Pending",
      property_type: "residential",
      service_category: "Home Repair & Care",
      service_slug: "ac-servicing-repair",
      service_name: "AC Servicing",
      customer_name: "Test User",
      phone: "01712345678",
      property_address: "Rampura, Dhaka",
      preferred_schedule: "10 AM",
      issue_description: "Not cooling",
      tracking_secret_hash: "secret-hash",
      idempotency_key: "idem-12345678",
      source_locale: "bn",
    };

    const view = toAdminView(full);
    expect("tracking_secret_hash" in view).toBe(false);
    expect("idempotency_key" in view).toBe(false);
    expect(view.booking_id).toBe("RS-ABC123");
  });
});

describe("booking status transitions", () => {
  it("enforces allowed transitions and final states", () => {
    expect(isStatusTransitionAllowed("Pending", "Reviewed")).toBe(true);
    expect(isStatusTransitionAllowed("Pending", "Approved")).toBe(true);
    expect(isStatusTransitionAllowed("Pending", "Completed")).toBe(false);
    expect(isStatusTransitionAllowed("Approved", "In Progress")).toBe(true);
    expect(isStatusTransitionAllowed("In Progress", "Completed")).toBe(true);
    expect(isStatusTransitionAllowed("Completed", "Pending")).toBe(false);
    expect(isStatusTransitionAllowed("Cancelled", "Approved")).toBe(false);
  });
});

describe("technician session tokens", () => {
  it("creates and verifies signed technician tokens and rejects tampered tokens", () => {
    const token = createTechnicianSessionToken("TECH-101", "tech@rabbitservice.bd");
    const verified = verifyTechnicianSessionToken(token);
    expect(verified).not.toBeNull();
    expect(verified?.techId).toBe("TECH-101");
    expect(verified?.email).toBe("tech@rabbitservice.bd");

    const tampered = token.slice(0, -4) + "AAAA";
    expect(verifyTechnicianSessionToken(tampered)).toBeNull();
    expect(verifyTechnicianSessionToken("invalid")).toBeNull();
  });
});

describe("services & team catalog integrity", () => {
  it("contains 21 services with unique slugs, valid categories, and existing image assets", () => {
    expect(SERVICES.length).toBe(21);
    const categoryIds = new Set(SERVICE_CATEGORIES.map((c) => c.id));
    const slugs = new Set<string>();

    for (const s of SERVICES) {
      expect(slugs.has(s.slug)).toBe(false);
      slugs.add(s.slug);
      expect(categoryIds.has(s.categoryId)).toBe(true);
      if (s.image) {
        const assetPath = path.join(process.cwd(), "public", s.image.replace(/^\//, ""));
        expect(fs.existsSync(assetPath)).toBe(true);
      }
    }
  });

  it("contains team members with unique IDs and existing avatar assets", () => {
    const ids = new Set<string>();
    for (const m of TEAM_MEMBERS) {
      expect(ids.has(m.id)).toBe(false);
      ids.add(m.id);
      const avatarPath = path.join(process.cwd(), "public", "images", "team", `${m.id}.svg`);
      expect(fs.existsSync(avatarPath)).toBe(true);
    }
  });
});

describe("environment, client IP, and status schema", () => {
  it("returns server env in non-production without requiring production secrets", () => {
    const env = getServerEnv();
    expect(env.NODE_ENV).toBe("test");
  });

  it("extracts client IP safely from x-real-ip and x-forwarded-for", () => {
    const withReal = { headers: new Headers({ "x-real-ip": "203.0.113.5" }) };
    expect(getClientIp(withReal)).toBe("203.0.113.5");

    const withXff = { headers: new Headers({ "x-forwarded-for": "10.0.0.1, 198.51.100.9" }) };
    expect(getClientIp(withXff)).toBe("198.51.100.9");

    const empty = { headers: new Headers() };
    expect(getClientIp(empty)).toBe("unknown");
  });

  it("validates updateStatusSchema payloads", () => {
    expect(updateStatusSchema.safeParse({ status: "Approved", customer_visible_message: "Confirmed" }).success).toBe(true);
    expect(updateStatusSchema.safeParse({ status: "InvalidStatus" }).success).toBe(false);
  });
});
