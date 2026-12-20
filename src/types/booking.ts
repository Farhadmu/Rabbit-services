export type Locale = "bn" | "en";
export type ThemeMode = "light" | "dark";

export type PropertyType = "residential" | "commercial" | "new-construction";

export type ServiceCategoryId =
  | "home-repair-care"
  | "property-maintenance-support"
  | "new-construction-installation";

export interface LocalizedText {
  bn: string;
  en: string;
}

export interface ServiceItem {
  slug: string;
  categoryId: ServiceCategoryId;
  title: LocalizedText;
  chipLabel?: LocalizedText;
  image?: string;
  shortDescription: LocalizedText;
  propertyTypes: PropertyType[];
  tasks: LocalizedText[];
  demoStartingPriceBdt: string;
  demoDuration: LocalizedText;
  iconName: string;
  popular?: boolean;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  code: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  image?: string;
  iconName: string;
}

export const BOOKING_STATUSES = [
  "Pending",
  "Reviewed",
  "Approved",
  "In Progress",
  "Completed",
  "Cancelled",
] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const ALLOWED_STATUS_TRANSITIONS: Record<BookingStatus, readonly BookingStatus[]> = {
  Pending: ["Reviewed", "Approved", "Cancelled"],
  Reviewed: ["Approved", "Cancelled"],
  Approved: ["In Progress", "Cancelled"],
  "In Progress": ["Completed", "Cancelled"],
  Completed: [],
  Cancelled: [],
};

export function isStatusTransitionAllowed(from: BookingStatus, to: BookingStatus): boolean {
  if (from === to) return true;
  return ALLOWED_STATUS_TRANSITIONS[from].includes(to);
}

export interface BookingRecord {
  booking_id: string;
  created_at: string;
  updated_at: string;
  status: BookingStatus;
  /** Legacy column: blank for bookings created after the form stopped asking. */
  property_type: PropertyType | "";
  service_category: string;
  service_slug: string;
  service_name: string;
  customer_name: string;
  phone: string;
  email?: string;
  property_address: string;
  preferred_schedule: string;
  issue_description: string;
  tracking_secret_hash: string;
  idempotency_key: string;
  source_locale: Locale;
}

export type AdminBookingView = Omit<BookingRecord, "tracking_secret_hash" | "idempotency_key">;

export function toAdminView(b: BookingRecord): AdminBookingView {
  const { tracking_secret_hash: _t, idempotency_key: _i, ...safe } = b;
  void _t;
  void _i;
  return safe;
}

export interface BookingTimelineEvent {
  event_id: string;
  booking_id: string;
  status: BookingStatus;
  event_timestamp: string;
  actor_type: "system" | "admin" | "technician";
  actor_id: string;
  customer_visible_message?: string;
}

export interface PublicBookingTrackingView {
  booking_id: string;
  status: BookingStatus;
  service_name: string;
  service_category: string;
  created_at: string;
  updated_at: string;
  timeline: Array<{
    event_id: string;
    status: BookingStatus;
    event_timestamp: string;
    customer_visible_message?: string;
  }>;
}
