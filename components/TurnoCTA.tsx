import { waLink, telLink, site, WA_RESERVA_MSG } from "@/lib/site";
import { IconWhatsApp, IconPhone, IconSparkle } from "./Icons";

export default function TurnoCTA() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-pine-deep via-pine to-clay-deep px-6 py-12 sm:px-12 sm:py-14">
          <div className="absolute inset-0 grid-bg opacity-20 mix-blend-overlay" />
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-clay/30 blur-3xl" />
          <div className="absolute -left-10 -bottom-20 h-56 w-56 rounded-full bg-sky/25 blur-3xl" />
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-cream/15 px-3 py-1 text-xs font-bold text-cream">
                <IconSparkle className="h-4 w-4" /> EL PRIMER PASO
              </p>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-cream">
                Pedir ayuda también es un acto de valentía
              </h2>
              <p className="mt-3 text-cream/85 text-lg">
                No tenés que poder con todo solo. Escribime y agendá tu primera
                consulta de orientación, sin cargo y sin compromiso. {site.onlineNote}.
              </p>
            </div>
            <div className="flex flex-col gap-3 w-full sm:w-auto shrink-0">
              <a
                href={waLink(WA_RESERVA_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-cream px-7 py-4 text-base font-bold text-pine shadow-xl hover:bg-white transition"
              >
                <IconWhatsApp className="h-5 w-5" />
                Agendar por WhatsApp
              </a>
              <a
                href={telLink}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-cream/12 ring-1 ring-cream/40 px-7 py-4 text-base font-semibold text-cream hover:bg-cream/20 transition"
              >
                <IconPhone className="h-5 w-5" />
                {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
