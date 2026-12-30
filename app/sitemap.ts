import type { MetadataRoute } from "next";
import { races, getRaceSlug } from "@/lib/races";

export default function sitemap(): MetadataRoute.Sitemap {
  const homepage = {
    url: "https://runningkalender.vercel.app/",
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 1,
  };

  const racePages = races.map((race) => ({
    url: `https://runningkalender.vercel.app/races/${getRaceSlug(race)}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [homepage, ...racePages];
}