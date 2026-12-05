import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.brand.name,
    short_name: site.brand.name,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#F5F4EF",
    theme_color: "#F5F4EF",
  };
}
