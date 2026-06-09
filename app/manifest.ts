import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.legalName,
    short_name: site.name,
    description:
      "Psicóloga clínica en Recoleta, CABA. Terapia individual, de pareja y para adolescentes, presencial u online. Coordiná por WhatsApp.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4eee4",
    theme_color: "#2f5d4f",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
