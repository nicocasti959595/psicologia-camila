import { site, waLink, WA_RESERVA_MSG } from "@/lib/site";
import { credentials } from "@/lib/content";
import { IconCheck, IconWhatsApp, IconQuote } from "./Icons";
import Reveal from "./Reveal";

function Portrait() {
  return (
    <svg viewBox="0 0 400 480" className="h-full w-full" role="img" aria-label="Retrato ilustrado de la Lic. Camila Funes">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbf7f0" />
          <stop offset="1" stopColor="#ece2d3" />
        </linearGradient>
        <linearGradient id="cloth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f7a67" />
          <stop offset="1" stopColor="#2f5d4f" />
        </linearGradient>
      </defs>

      <rect width="400" height="480" fill="url(#bg)" />

      {/* aros decorativos */}
      <circle cx="200" cy="232" r="150" fill="none" stroke="#2f5d4f" strokeOpacity="0.12" />
      <circle cx="200" cy="232" r="172" fill="none" stroke="#cd7c58" strokeOpacity="0.12" />

      {/* hombros / ropa */}
      <path d="M70 480 C72 392 132 350 200 350 C268 350 328 392 330 480 Z" fill="url(#cloth)" />
      {/* cuello */}
      <path d="M178 318 h44 v40 q-22 16 -44 0 Z" fill="#e0ad8d" />
      {/* pelo (detrás) */}
      <ellipse cx="200" cy="214" rx="104" ry="116" fill="#3a2a22" />
      {/* cara */}
      <ellipse cx="200" cy="248" rx="74" ry="86" fill="#e9bd9d" />
      {/* flequillo / nacimiento del pelo */}
      <path d="M126 214 C140 150 260 150 274 214 C250 186 150 186 126 214 Z" fill="#3a2a22" />
      {/* mejillas */}
      <circle cx="166" cy="270" r="13" fill="#d98c6a" opacity="0.28" />
      <circle cx="234" cy="270" r="13" fill="#d98c6a" opacity="0.28" />
      {/* cejas */}
      <path d="M168 232 q14 -8 28 -1" fill="none" stroke="#3a2a22" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M204 231 q14 -7 28 1" fill="none" stroke="#3a2a22" strokeWidth="3.4" strokeLinecap="round" />
      {/* ojos (serenos) */}
      <path d="M170 250 q12 9 24 0" fill="none" stroke="#3a2a22" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M206 250 q12 9 24 0" fill="none" stroke="#3a2a22" strokeWidth="3.6" strokeLinecap="round" />
      {/* nariz */}
      <path d="M200 258 l-5 16 q5 4 10 0" fill="none" stroke="#cf9a78" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* sonrisa suave */}
      <path d="M180 292 q20 18 40 0" fill="none" stroke="#b1633f" strokeWidth="3.6" strokeLinecap="round" />
      {/* mechones laterales sobre los hombros */}
      <path d="M104 214 C92 320 118 372 150 388 C132 360 126 300 132 250 Z" fill="#3a2a22" />
      <path d="M296 214 C308 320 282 372 250 388 C268 360 274 300 268 250 Z" fill="#3a2a22" />

      {/* hojita (marca) */}
      <g transform="translate(300 360)" fill="#cd7c58">
        <path d="M0 44 V20" stroke="#cd7c58" strokeWidth="3" strokeLinecap="round" />
        <path d="M0 26 C0 8 -16 -2 -34 -3 C-36 16 -22 28 0 26 Z" opacity="0.9" />
        <path d="M0 20 C0 0 18 -12 38 -14 C40 6 24 22 0 20 Z" />
      </g>
    </svg>
  );
}

export default function About() {
  return (
    <section id="sobre-mi" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute -right-24 top-1/4 -z-10 h-96 w-96 rounded-full bg-clay/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Retrato */}
        <Reveal className="relative order-1 lg:order-none">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -inset-3 rounded-[2.4rem] bg-gradient-to-br from-pine/15 to-clay/15 blur-xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-line shadow-2xl shadow-pine/10 bg-cream">
              <Portrait />
            </div>
            <div className="absolute -bottom-5 left-5 sm:-left-5 flex items-center gap-3 rounded-2xl bg-pine px-4 py-3 text-cream shadow-xl">
              <span className="font-display text-2xl font-semibold">{site.matricula}</span>
              <span className="text-xs leading-tight text-cream/80">Matrícula<br />habilitante</span>
            </div>
          </div>
        </Reveal>

        {/* Texto */}
        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-clay-deep">
            Sobre mí
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-ink">
            Hola, soy Camila
          </h2>
          <div className="mt-5 space-y-4 text-muted">
            <p>
              Soy <strong className="text-ink-soft font-semibold">Licenciada en Psicología</strong> y
              hace más de diez años acompaño a personas que atraviesan momentos
              difíciles, decisiones importantes o el simple —y profundo— deseo de
              conocerse mejor.
            </p>
            <p>
              Creo en una terapia <strong className="text-ink-soft font-semibold">cálida, humana y sin
              etiquetas</strong>, donde puedas sentirte realmente escuchada. Mi trabajo
              combina la escucha atenta con herramientas concretas y con base en la
              evidencia, para que cada encuentro te deje algo para llevarte.
            </p>
            <p>
              No tenés que estar “muy mal” para empezar terapia. A veces el mejor
              momento para pedir ayuda es justo antes de tocar fondo.
            </p>
          </div>

          {/* Cita */}
          <div className="mt-7 relative rounded-2xl border border-line bg-cream p-5 pl-6">
            <span className="absolute -top-3 left-5 text-clay">
              <IconQuote className="h-7 w-7" />
            </span>
            <p className="font-display text-lg italic text-ink">
              “Mi rol no es darte las respuestas, sino acompañarte a encontrarlas.”
            </p>
          </div>

          {/* Credenciales */}
          <ul className="mt-7 grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
            {credentials.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-sm text-ink-soft">
                <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-pine-bright" />
                {c}
              </li>
            ))}
          </ul>

          <a
            href={waLink(WA_RESERVA_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-pine px-7 py-4 text-base font-semibold text-cream shadow-xl shadow-pine/25 hover:bg-pine-bright transition"
          >
            <IconWhatsApp className="h-5 w-5" />
            Quiero coordinar una consulta
          </a>
        </div>
      </div>
    </section>
  );
}
