import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { localBusinessJsonLd, personJsonLd, faqJsonLd } from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.legalName} — Psicóloga en Recoleta, CABA · Terapia online`,
    template: `%s | ${site.legalName}`,
  },
  description:
    "Psicóloga clínica en Recoleta, CABA. Terapia individual, de pareja y para adolescentes. Ansiedad, ataques de pánico, depresión, autoestima, estrés y duelos. Atención presencial u online en toda la Argentina. Primera consulta de orientación sin cargo. Coordiná por WhatsApp.",
  keywords: [
    "psicóloga Recoleta",
    "psicólogo CABA",
    "terapia online Argentina",
    "psicóloga ansiedad Buenos Aires",
    "ataques de pánico",
    "terapia de pareja CABA",
    "psicóloga depresión",
    "terapia cognitivo conductual",
    "consulta psicológica online",
    "psicóloga adolescentes",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.legalName,
    title: `${site.legalName} — Un espacio para reencontrarte con vos`,
    description:
      "Terapia individual, de pareja y para adolescentes, presencial en CABA u online. Un espacio confidencial y sin juicios. Primera consulta de orientación sin cargo.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.legalName} — Psicóloga en CABA · Terapia online`,
    description:
      "Ansiedad, pánico, depresión, autoestima, pareja y duelos. Presencial u online. Primera consulta sin cargo.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "Health",
};

export const viewport: Viewport = {
  themeColor: "#2f5d4f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
        />
        {children}
      </body>
    </html>
  );
}
