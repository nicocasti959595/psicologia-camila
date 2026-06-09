"use client";

import { useEffect, useState } from "react";
import { site, waLink, telLink, WA_RESERVA_MSG } from "@/lib/site";
import { BrandMark, IconPhone, IconWhatsApp, IconSparkle } from "./Icons";

const NAV = [
  { href: "#consultas", label: "Consultas" },
  { href: "#enfoque", label: "Cómo trabajo" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#modalidades", label: "Modalidades" },
  { href: "#como-empezamos", label: "Cómo empezamos" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Barra superior */}
      <div className="bg-gradient-to-r from-pine-deep via-pine to-clay-deep text-cream text-[13px] sm:text-sm">
        <div className="mx-auto max-w-7xl px-4 h-9 flex items-center justify-center sm:justify-between gap-3">
          <p className="font-medium tracking-wide flex items-center gap-2">
            <IconSparkle className="h-3.5 w-3.5" />
            {site.bookingNote} · {site.onlineNote}
          </p>
          <a
            href={telLink}
            className="hidden sm:flex items-center gap-1.5 font-semibold hover:underline underline-offset-2"
          >
            <IconPhone className="h-4 w-4" /> {site.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Navegación */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-cream/90 backdrop-blur-md border-b border-line shadow-[0_10px_30px_-18px_rgba(33,68,58,0.5)]"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 group">
            <span className="grid place-items-center h-10 w-10 rounded-2xl bg-pine text-cream shadow-lg shadow-pine/25 group-hover:scale-105 transition">
              <BrandMark className="h-6 w-6" />
            </span>
            <span className="leading-tight">
              <span className="block font-display font-semibold text-[19px] text-ink tracking-tight">
                {site.name}
              </span>
              <span className="block text-[10px] uppercase tracking-[0.26em] text-clay-deep font-semibold">
                Psicóloga · {site.matricula}
              </span>
            </span>
          </a>

          <ul className="hidden xl:flex items-center gap-1 text-sm text-ink-soft">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="px-3 py-2 rounded-lg hover:text-pine hover:bg-pine/5 transition"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={waLink(WA_RESERVA_MSG)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-cream hover:bg-pine-bright transition shadow-lg shadow-pine/20"
            >
              <IconWhatsApp className="h-4 w-4" />
              Primera consulta
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Abrir menú"
              aria-expanded={open}
              className="xl:hidden grid place-items-center h-10 w-10 rounded-lg border border-line text-ink bg-cream/70"
            >
              <span className="sr-only">Menú</span>
              <div className="space-y-1.5">
                <span className={`block h-0.5 w-5 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`} />
                <span className={`block h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
                <span className={`block h-0.5 w-5 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
              </div>
            </button>
          </div>
        </nav>

        {/* Menú mobile */}
        {open && (
          <div className="xl:hidden border-t border-line bg-cream/97 backdrop-blur-md">
            <ul className="px-4 py-3 space-y-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="block px-3 py-3 rounded-lg text-ink-soft hover:text-pine hover:bg-pine/5"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={waLink(WA_RESERVA_MSG)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-pine px-4 py-3 font-semibold text-cream"
                >
                  <IconWhatsApp className="h-5 w-5" /> Agendar primera consulta
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
