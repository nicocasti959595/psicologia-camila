import { coberturas } from "@/lib/content";
import { waLink, WA_DEFAULT_MSG } from "@/lib/site";
import { IconSparkle } from "./Icons";

export default function ObrasSociales() {
  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-cream px-6 py-10 sm:px-10 shadow-lg shadow-pine/5">
          <div className="absolute -right-16 -bottom-16 h-56 w-56 rounded-full bg-pine/8 blur-3xl" />
          <div className="relative flex flex-col lg:flex-row lg:items-center gap-8">
            <div className="lg:w-1/3">
              <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-clay-deep">
                <IconSparkle className="h-4 w-4" /> Honorarios y coberturas
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-ink">
                Sesión particular con factura para reintegro
              </h2>
              <p className="mt-3 text-sm text-muted">
                La atención es particular. Te entrego la factura para que gestiones
                el reintegro con tu obra social o prepaga. Consultame por el valor
                de la sesión y las formas de pago vigentes.
              </p>
              <a
                href={waLink(WA_DEFAULT_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-pine/30 bg-pine/5 px-5 py-2.5 text-sm font-semibold text-pine hover:bg-pine/10 transition"
              >
                Consultar honorarios
              </a>
            </div>

            <div className="lg:w-2/3 flex flex-wrap gap-2.5">
              {coberturas.map((o) => (
                <span
                  key={o}
                  className="inline-flex items-center rounded-full border border-line bg-sand/70 px-4 py-2.5 text-sm font-medium text-ink-soft"
                >
                  {o}
                </span>
              ))}
              <span className="inline-flex items-center rounded-full border border-clay/30 bg-clay/10 px-4 py-2.5 text-sm font-medium text-clay-deep">
                y otras prepagas
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
