import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TeamMemberProfileClient } from "@/components/team/TeamMemberProfileClient";
import { TEAM_MEMBERS } from "@/config/services";

export function generateStaticParams() {
  return TEAM_MEMBERS.map((m) => ({ id: m.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const decoded = decodeURIComponent(id).toLowerCase();
  const member = TEAM_MEMBERS.find((m) => m.id.toLowerCase() === decoded);
  if (!member) {
    return { title: "Technician Not Found | Rabbit Service" };
  }
  return {
    title: `${member.name.en} (${member.id}) | Rabbit Service Team`,
    description: member.bio.en,
  };
}

export default async function TeamMemberProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const decoded = decodeURIComponent(id).toLowerCase();
  const member = TEAM_MEMBERS.find((m) => m.id.toLowerCase() === decoded);

  if (!member) {
    notFound();
  }

  return <TeamMemberProfileClient member={member} />;
}
