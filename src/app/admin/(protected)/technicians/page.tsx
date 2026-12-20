import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminTechniciansClient } from "@/components/admin/AdminTechniciansClient";
import { requireAdminSession } from "@/lib/auth/auth";
import { listAllTechnicians } from "@/lib/technician/store";
import { toPublicTechnician } from "@/types/technician";

export const dynamic = "force-dynamic";

export default async function AdminTechniciansPage() {
  const session = await requireAdminSession();
  if (!session?.user?.email) {
    redirect("/admin/login");
  }

  const technicians = (await listAllTechnicians()).map(toPublicTechnician);

  return (
    <AdminShell adminEmail={session.user.email}>
      <AdminTechniciansClient initialTechnicians={technicians} />
    </AdminShell>
  );
}
