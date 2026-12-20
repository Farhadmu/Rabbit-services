import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdminSession } from "@/lib/auth/auth";
import { listAllBookings } from "@/lib/google-sheets/repository";
import { toAdminView } from "@/types/booking";

export default async function AdminDashboardPage() {
  const session = await requireAdminSession();
  if (!session?.user?.email) {
    redirect("/admin/login");
  }

  const bookings = (await listAllBookings()).map(toAdminView);

  return (
    <AdminShell adminEmail={session.user.email}>
      <AdminDashboardClient bookings={bookings} />
    </AdminShell>
  );
}
