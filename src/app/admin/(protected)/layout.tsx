import { redirect } from "next/navigation";
import { requireAdminSession } from "@/lib/auth/auth";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdminSession();
  if (!session?.user?.email) {
    redirect("/admin/login");
  }

  return <>{children}</>;
}
