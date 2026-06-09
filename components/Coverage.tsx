import { nearby } from "@/lib/content";
import { site, waLink, telLink, WA_RESERVA_MSG } from "@/lib/site";
import { IconMap, IconWhatsApp, IconCheck, IconClock, IconPhone, IconOnline } from "./Icons";

export default function Coverage() {
  return (
    <section id="ubicacion" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute -left-20 top-10 -z-10 h-80 w-80 rounded-full bg-pine/8 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-clay-deep">
            Dónde nos vemos
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-ink">
            En Recoleta o donde estés
          </h2>
          <p className="mt-4 text-muted max-w-lg">
            El consultorio está en {site.addressStreet}, {site.addressLocality}, a
            pasos del subte y con colectivos cerca. Un espacio tranquilo, cuidado y
            reservado. Y si preferís, nos vemos por videollamada desde donde estés.
          </p>

          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-3 rounded-2xl border border-line bg-cream p-4">
              <span className="grid place-items-center h-11 w-11 rounded-xl bg-pine/8 text-pine ring-1 ring-pine/15">
                <IconMap className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <p className="text-xs text-muted">Consultorio</p>
                <p className="font-semibold text-ink text-sm">{site.addressStreet}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-line bg-cream p-4">
              <span className="grid place-items-center h-11 w-11 rounded-xl bg-pine/8 text-pine ring-1 ring-pine/15">
                <IconClock className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <p className="text-xs text-muted">Horarios</p>
                <p className="font-semibold text-ink text-sm">{site.hours}</p>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3 rounded-2xl border border-clay/25 bg-clay/8 p-4">
            <span className="grid place-items-center h-11 w-11 shrink-0 rounded-xl bg-clay/15 text-clay-deep ring-1 ring-clay/25">
              <IconOnline className="h-5 w-5" />
            </span>
            <p className="text-sm text-ink-soft">
              <strong className="text-ink font-semibold">Terapia online</strong> por
              videollamada a todo el país y el exterior, con la misma calidad de
              atención.
            </p>
          </div>

          <p className="mt-6 text-sm font-medium text-ink">Atiendo a personas de:</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {nearby.map((z) => (
              <li
                key={z}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-3 py-1.5 text-sm text-ink-soft hover:border-pine/40 hover:text-pine transition"
              >
                <IconCheck className="h-3.5 w-3.5 text-pine-bright" />
                {z}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <a
              href={waLink(WA_RESERVA_MSG)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-pine px-5 py-3 text-sm font-semibold text-cream hover:bg-pine-bright transition"
            >
              <IconWhatsApp className="h-4 w-4" />
              Agendar consulta
            </a>
            <a
              href={telLink}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-cream px-5 py-3 text-sm font-semibold text-ink hover:bg-sand transition"
            >
              <IconPhone className="h-4 w-4 text-pine" />
              {site.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="glass rounded-[2rem] p-3">
            <div className="overflow-hidden rounded-[1.5rem] border border-line">
              <iframe
                title={`Ubicación del consultorio de ${site.brandFull}`}
                src="https://www.openstreetmap.org/export/embed.html?bbox=-58.41%2C-34.61%2C-58.37%2C-34.59&layer=mapnik&marker=-34.5995%2C-58.3923"
                className="w-full h-[380px] grayscale-[0.15] contrast-[1.02]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div className="absolute -top-4 -right-3 flex items-center gap-2 rounded-2xl bg-cream px-4 py-3 shadow-xl border border-line">
            <IconMap className="h-6 w-6 text-clay-deep" />
            <div className="leading-tight">
              <p className="text-xs text-muted">Estás cerca</p>
              <p className="text-sm font-extrabold text-ink">Recoleta, CABA</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
