import { testimonials } from "@/lib/content";
import { IconStar, IconQuote } from "./Icons";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section id="opiniones" className="relative py-20 sm:py-28 bg-sand/40">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-clay-deep">
              Opiniones
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-ink">
              Lo que cuentan quienes pasaron por acá
            </h2>
            <p className="mt-3 text-sm text-muted max-w-xl">
              Testimonios reales compartidos con permiso. Para cuidar la
              confidencialidad, usamos solo iniciales.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-line bg-cream px-5 py-3">
            <span className="font-display text-3xl font-semibold text-pine">4,9</span>
            <div>
              <span className="flex text-clay">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IconStar key={i} className="h-4 w-4" />
                ))}
              </span>
              <p className="text-xs text-muted">+120 testimonios</p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name + i}
              delay={i * 60}
              className="card-soft bg-cream border border-line rounded-[1.5rem] p-6 flex flex-col"
            >
              <span className="flex text-clay">
                {Array.from({ length: 5 }).map((_, j) => (
                  <IconStar key={j} className="h-4 w-4" />
                ))}
              </span>
              <p className="mt-4 text-ink-soft flex-1">“{t.text}”</p>
              <div className="mt-5 flex items-center gap-3 pt-4 border-t border-line">
                <span className="grid place-items-center h-10 w-10 rounded-full bg-pine/10 text-pine ring-1 ring-pine/15">
                  <IconQuote className="h-5 w-5" />
                </span>
                <div className="leading-tight">
                  <p className="font-semibold text-ink text-sm">{t.name}</p>
                  <p className="text-xs text-muted">{t.area}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
