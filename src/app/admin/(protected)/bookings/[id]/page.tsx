import { notFound, redirect } from "next/navigation";
import { AdminBookingDetailClient } from "@/components/admin/AdminBookingDetailClient";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdminSession } from "@/lib/auth/auth";
import { findBookingById, getTimelineForBooking } from "@/lib/google-sheets/repository";
import { toAdminView } from "@/types/booking";

export default async function AdminBookingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireAdminSession();
  if (!session?.user?.email) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const booking = await findBookingById(decodeURIComponent(id));
  if (!booking) {
    notFound();
  }

  const timeline = await getTimelineForBooking(booking.booking_id);

  return (
    <AdminShell adminEmail={session.user.email}>
      <AdminBookingDetailClient booking={toAdminView(booking)} timeline={timeline} />
    </AdminShell>
  );
}
