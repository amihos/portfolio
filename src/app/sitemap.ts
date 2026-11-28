import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { writeups } from "@/content/writeups";
import { profile } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.siteUrl, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({ url: `${profile.siteUrl}/projects/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...writeups.map((w) => ({ url: `${profile.siteUrl}/notes/${w.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
