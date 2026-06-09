import { steps } from "@/lib/content";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section id="como-empezamos" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-clay-deep">
            Cómo empezamos
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-ink">
            Dar el primer paso es más simple de lo que parece
          </h2>
          <p className="mt-4 text-muted">
            No hace falta tener nada resuelto para empezar. Solo animarte a escribir
            el primer mensaje.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <div className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-pine/25 to-transparent" />
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 90} className="relative text-center">
              <div className="relative mx-auto grid place-items-center h-16 w-16 rounded-full bg-gradient-to-br from-pine-bright to-pine-deep text-cream font-display text-xl font-semibold shadow-lg shadow-pine/20">
                {s.n}
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm text-muted px-2">{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
