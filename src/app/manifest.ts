import type { MetadataRoute } from "next";
import { assets, siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#071525",
    theme_color: "#0C172A",
    lang: "en",
    categories: ["portfolio", "education", "business"],
    icons: [
      {
        src: assets.logo,
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
