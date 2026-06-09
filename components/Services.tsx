import { specialties } from "@/lib/content";
import { iconMap, IconArrow } from "./Icons";
import { waLink, WA_RESERVA_MSG } from "@/lib/site";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="consultas" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-clay-deep">
            En qué te puedo acompañar
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-ink">
            Lo que estás transitando tiene un lugar acá
          </h2>
          <p className="mt-4 text-muted">
            Cada persona y cada motivo de consulta es único. Estos son algunos de
            los temas que trabajo con más frecuencia, pero si lo tuyo no aparece
            en la lista, escribime igual: lo vemos juntas.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {specialties.map((s, i) => {
            const Icon = iconMap[s.icon];
            return (
              <Reveal
                as="article"
                key={s.title}
                delay={i * 60}
                className="card-soft bg-cream border border-line rounded-[1.5rem] p-6 flex flex-col"
              >
                <span className="grid place-items-center h-14 w-14 rounded-2xl bg-pine/8 text-pine ring-1 ring-pine/15 p-3.5">
                  <Icon className="h-full w-full" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-muted flex-1">{s.desc}</p>

                <div className="mt-4 flex flex-wrap gap-2 pt-4 border-t border-line">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-sand px-2.5 py-1 text-[11px] font-medium text-ink-soft ring-1 ring-line"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 rounded-[1.5rem] border border-line bg-sand/60 px-6 py-5 text-center sm:text-left">
          <p className="text-ink font-medium">
            ¿No sabés por dónde empezar o si esto es para vos? La primera consulta
            es justamente para eso.
          </p>
          <a
            href={waLink(WA_RESERVA_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-cream hover:bg-pine-bright transition"
          >
            Agendar primera consulta <IconArrow className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
