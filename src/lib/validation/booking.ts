import { z } from "zod";
import { isValidBdPhone, normalizeBdPhone, toEnglishDigits } from "@/lib/phone";
import { BOOKING_STATUSES } from "@/types/booking";

export function sanitizeText(raw: string): string {
  return raw.trim();
}

/**
 * Neutralizes spreadsheet formula injection when exporting values to CSV.
 */
export function escapeCsvCell(value: string): string {
  const str = String(value ?? "");
  if (/^[=+\-@]/.test(str)) {
    return `'${str}`;
  }
  return str;
}

export const createBookingSchema = z.object({
  property_type: z.enum(["residential", "commercial", "new-construction"]).default("residential"),
  service_slug: z.string().min(2).max(100),
  customer_name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long")
    .transform(sanitizeText),
  phone: z
    .string()
    .trim()
    .transform(normalizeBdPhone)
    .refine((val) => isValidBdPhone(val), {
      message: "Enter a valid 11-digit Bangladeshi mobile number (01XXXXXXXXX)",
    }),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .optional()
    .or(z.literal("")),
  property_address: z
    .string()
    .trim()
    .min(5, "Please provide a complete address")
    .max(300)
    .transform(sanitizeText),
  preferred_schedule: z
    .string()
    .trim()
    .min(2, "Please provide a preferred date or time")
    .max(120)
    .transform(sanitizeText),
  issue_description: z
    .string()
    .trim()
    .min(5, "Please briefly describe the issue or work needed")
    .max(1000)
    .transform(sanitizeText),
  idempotency_key: z.string().min(8).max(128),
  source_locale: z.enum(["bn", "en"]).default("bn"),
});

export const trackBookingSchema = z.object({
  booking_id: z
    .string()
    .trim()
    .transform((v) => toEnglishDigits(v).toUpperCase())
    .refine((v) => /^RS-[A-Z0-9]{6,12}$/.test(v), "Invalid Booking ID format"),
  phone: z
    .string()
    .trim()
    .transform(normalizeBdPhone)
    .refine((val) => isValidBdPhone(val), {
      message: "Enter a valid 11-digit mobile number",
    }),
});

export const updateStatusSchema = z.object({
  status: z.enum(BOOKING_STATUSES),
  customer_visible_message: z
    .string()
    .trim()
    .max(300)
    .transform(sanitizeText)
    .optional(),
});
