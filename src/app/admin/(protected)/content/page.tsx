import { redirect } from "next/navigation";
import { AdminContentClient } from "@/components/admin/AdminContentClient";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdminSession } from "@/lib/auth/auth";

export default async function AdminContentPage() {
  const session = await requireAdminSession();
  if (!session?.user?.email) {
    redirect("/admin/login");
  }

  return (
    <AdminShell adminEmail={session.user.email}>
      <AdminContentClient />
    </AdminShell>
  );
}
