import { approach } from "@/lib/content";
import { iconMap } from "./Icons";
import Reveal from "./Reveal";

export default function WhyUs() {
  return (
    <section id="enfoque" className="relative py-20 sm:py-28 overflow-hidden bg-sand/40">
      <div className="absolute top-1/3 right-0 -z-10 h-96 w-96 rounded-full bg-pine/8 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div className="lg:sticky lg:top-28">
            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-clay-deep">
              Cómo trabajo
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-ink">
              Un acompañamiento serio, cálido y a tu medida
            </h2>
            <p className="mt-4 text-muted max-w-lg">
              La terapia no es un molde único. Es un vínculo de confianza que
              construimos sesión a sesión, con un encuadre claro y un objetivo en
              común: que estés mejor. Estos son los pilares de mi forma de trabajar.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
              {[
                { k: "10+", v: "años de experiencia" },
                { k: "100%", v: "confidencial" },
                { k: "4,9★", v: "valoración media" },
              ].map((x) => (
                <div key={x.v} className="rounded-2xl border border-line bg-cream p-4 text-center">
                  <p className="font-display text-2xl font-semibold text-pine">{x.k}</p>
                  <p className="mt-1 text-[11px] leading-tight text-muted">{x.v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {approach.map((w, i) => {
              const Icon = iconMap[w.icon];
              return (
                <Reveal
                  key={w.title}
                  delay={i * 70}
                  className="rounded-2xl border border-line bg-cream p-6 hover:border-pine/30 hover:shadow-lg hover:shadow-pine/5 transition"
                >
                  <span className="grid place-items-center h-11 w-11 rounded-xl bg-pine/8 text-pine ring-1 ring-pine/15">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{w.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{w.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
