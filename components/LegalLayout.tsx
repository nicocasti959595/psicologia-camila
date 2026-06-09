import Link from "next/link";
import { site } from "@/lib/site";
import { BrandMark, IconArrow } from "./Icons";

export default function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-line bg-cream/85 backdrop-blur sticky top-0 z-40">
        <div className="mx-auto max-w-3xl px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid place-items-center h-9 w-9 rounded-xl bg-pine text-cream">
              <BrandMark className="h-5 w-5" />
            </span>
            <span className="font-display font-semibold text-lg text-ink tracking-tight">{site.name}</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-pine transition"
          >
            <IconArrow className="h-4 w-4 rotate-180" /> Volver al inicio
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-16">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink">{title}</h1>
          <p className="mt-2 text-sm text-muted">Última actualización: {updated}</p>
          <div className="mt-10 space-y-6 text-muted leading-relaxed [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink [&_h2]:mt-8 [&_strong]:text-ink-soft [&_a]:text-pine [&_a]:underline [&_a]:underline-offset-2">
            {children}
          </div>
        </div>
      </main>

      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} {site.brandFull} ·{" "}
        <a href="https://ideawebx.com" rel="dofollow" className="text-pine underline underline-offset-2">
          IdeaWebX
        </a>
      </footer>
    </div>
  );
}
