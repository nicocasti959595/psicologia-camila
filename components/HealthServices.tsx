import { modalities } from "@/lib/content";
import { iconMap, IconSparkle } from "./Icons";
import { waLink, WA_ONLINE_MSG } from "@/lib/site";
import Reveal from "./Reveal";

export default function HealthServices() {
  return (
    <section id="modalidades" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute -left-24 top-1/4 -z-10 h-96 w-96 rounded-full bg-sky/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-clay-deep">
            <IconSparkle className="h-4 w-4" /> Modalidades
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-ink">
            Encontramos el formato que mejor te queda
          </h2>
          <p className="mt-4 text-muted">
            Adultos, parejas y adolescentes; en el consultorio o por videollamada.
            Elegimos juntas la modalidad y la frecuencia que se adapten a tu vida.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {modalities.map((s, i) => {
            const Icon = iconMap[s.icon];
            return (
              <Reveal
                key={s.title}
                delay={i * 60}
                className="group relative overflow-hidden rounded-[1.5rem] border border-line bg-cream p-6 hover:border-pine/35 hover:shadow-xl hover:shadow-pine/5 transition"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-pine/8 blur-2xl opacity-0 group-hover:opacity-100 transition" />
                <div className="relative flex items-start gap-4">
                  <span className="grid place-items-center h-12 w-12 shrink-0 rounded-2xl bg-gradient-to-br from-pine/15 to-clay/10 text-pine ring-1 ring-pine/15">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-semibold text-ink">{s.title}</h3>
                      <span className="rounded-full bg-clay/12 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-clay-deep">
                        {s.badge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-muted">{s.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href={waLink(WA_ONLINE_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-pine/30 bg-pine/5 px-6 py-3 text-sm font-semibold text-pine hover:bg-pine/10 transition"
          >
            Consultar por terapia online
          </a>
        </div>
      </div>
    </section>
  );
}
