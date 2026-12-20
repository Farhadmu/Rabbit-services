import type { MetadataRoute } from "next";
import { TEAM_MEMBERS, SERVICES } from "@/config/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rabbit-delta-three.vercel.app";

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/team",
    "/contact",
    "/booking",
    "/track-booking",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
  }));

  const teamRoutes = TEAM_MEMBERS.map((m) => ({
    url: `${baseUrl}/team/${m.id}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...serviceRoutes, ...teamRoutes];
}
