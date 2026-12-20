import { redirect } from "next/navigation";
import { TechnicianPortalClient } from "@/components/technician/TechnicianPortalClient";
import { getTechnicianSession } from "@/lib/technician/session";
import { findTechnicianById } from "@/lib/technician/store";
import { toPublicTechnician } from "@/types/technician";

export const dynamic = "force-dynamic";

export default async function TechnicianPortalPage() {
  const session = await getTechnicianSession();
  if (!session) {
    redirect("/technician/login");
  }

  const tech = await findTechnicianById(session.techId);
  if (!tech || tech.status === "suspended") {
    redirect("/technician/login");
  }

  return <TechnicianPortalClient initialTechnician={toPublicTechnician(tech)} />;
}
