import { site, waLink, WA_RESERVA_MSG } from "@/lib/site";
import {
  BrandMark,
  IconWhatsApp,
  IconCheck,
  IconStar,
  IconArrow,
} from "./Icons";

const trust = [
  "Primera consulta sin cargo",
  "Presencial u online",
  "100% confidencial",
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Fondos */}
      <div className="absolute inset-0 -z-10 dot-bg" />
      <div className="absolute -top-40 -right-32 -z-10 h-[36rem] w-[36rem] rounded-full bg-pine/12 blur-[120px]" />
      <div className="absolute -bottom-48 -left-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-clay/12 blur-[120px]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-pine/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* Columna texto */}
        <div className="reveal">
          <div className="inline-flex items-center gap-2 rounded-full border border-pine/20 bg-pine/5 px-4 py-1.5 text-xs font-semibold text-pine">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-pine animate-ping opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-pine" />
            </span>
            {site.tagline}
          </div>

          <h1 className="mt-6 font-display font-semibold leading-[1.05] text-[2.7rem] sm:text-6xl lg:text-[4.2rem] text-ink">
            Un espacio para pensarte, sentirte y{" "}
            <span className="text-gradient">reencontrarte.</span>
          </h1>

          <p className="mt-5 text-lg text-muted max-w-xl">
            {site.claim}
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-ink-soft font-medium">
                <IconCheck className="h-5 w-5 text-pine-bright" />
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href={waLink(WA_RESERVA_MSG)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-pine px-7 py-4 text-base font-semibold text-cream shadow-xl shadow-pine/25 hover:bg-pine-bright transition"
            >
              <IconWhatsApp className="h-5 w-5" />
              Agendar primera consulta
            </a>
            <a
              href="#consultas"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-line bg-cream px-7 py-4 text-base font-semibold text-ink hover:border-pine/40 hover:bg-sand transition"
            >
              Ver consultas
              <IconArrow className="h-4 w-4 text-clay-deep" />
            </a>
          </div>

          <div className="mt-7 flex items-center gap-3 text-sm text-muted">
            <div className="flex -space-x-2">
              {["MG", "LP", "CD", "SM"].map((i) => (
                <span
                  key={i}
                  className="grid place-items-center h-8 w-8 rounded-full border-2 border-bone bg-sand text-[10px] font-bold text-pine"
                >
                  {i}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="flex text-clay">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IconStar key={i} className="h-4 w-4" />
                ))}
              </span>
              <span className="font-semibold text-ink">4,9</span>
              <span>· +120 testimonios</span>
            </div>
          </div>
        </div>

        {/* Columna visual: círculo de respiración */}
        <div className="relative reveal" style={{ animationDelay: "120ms" }}>
          <div className="relative mx-auto grid aspect-square w-full max-w-[26rem] place-items-center">
            {/* halo de fondo */}
            <div
              className="absolute inset-10 rounded-full bg-gradient-to-br from-pine/30 via-sky/20 to-clay/30 blur-2xl"
              style={{ animation: "breatheGlow 11s ease-in-out infinite" }}
            />
            {/* anillos concéntricos */}
            <div className="absolute inset-0 rounded-full border border-pine/15" />
            <div className="absolute inset-[8%] rounded-full border border-pine/12" />
            <div className="absolute inset-[16%] rounded-full border border-clay/15" />

            {/* núcleo que respira */}
            <div
              className="relative grid h-[58%] w-[58%] place-items-center rounded-full bg-gradient-to-br from-pine-bright via-pine to-pine-deep text-cream shadow-2xl shadow-pine/30"
              style={{ animation: "breathe 11s ease-in-out infinite" }}
            >
              <div className="text-center">
                <BrandMark className="mx-auto h-9 w-9 text-cream/90" />
                <div className="relative mt-3 h-8 w-28">
                  <span
                    className="absolute inset-0 grid place-items-center font-display text-2xl font-medium tracking-wide"
                    style={{ animation: "labelIn 11s ease-in-out infinite" }}
                  >
                    Inhalá
                  </span>
                  <span
                    className="absolute inset-0 grid place-items-center font-display text-2xl font-medium tracking-wide"
                    style={{ animation: "labelOut 11s ease-in-out infinite" }}
                  >
                    Exhalá
                  </span>
                </div>
                <p className="mt-1 text-[11px] uppercase tracking-[0.28em] text-cream/70">
                  Respirá conmigo
                </p>
              </div>
            </div>

            {/* punto que orbita */}
            <div className="absolute inset-[4%] animate-spin-slow">
              <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-clay shadow-md shadow-clay/40" />
            </div>
          </div>

          {/* Tarjeta flotante: primera consulta */}
          <div className="absolute -bottom-3 left-0 sm:-left-4 flex items-center gap-3 rounded-2xl bg-cream px-4 py-3 shadow-xl border border-line animate-float">
            <span className="grid place-items-center h-10 w-10 rounded-xl bg-pine/10 text-pine">
              <IconCheck className="h-6 w-6" />
            </span>
            <div className="leading-tight">
              <p className="text-[11px] text-muted">Primera consulta</p>
              <p className="text-sm font-bold text-ink">De orientación · sin cargo</p>
            </div>
          </div>

          {/* Chip flotante: modalidad */}
          <div
            className="absolute -top-2 right-0 sm:-right-2 flex items-center gap-2 rounded-full bg-cream px-4 py-2 shadow-lg border border-line animate-float"
            style={{ animationDelay: "1.4s" }}
          >
            <span className="h-2 w-2 rounded-full bg-clay animate-blink" />
            <span className="text-xs font-semibold text-ink">Presencial · Online</span>
          </div>
        </div>
      </div>
    </section>
  );
}
