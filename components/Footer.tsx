import { site, waLink, telLink, mailLink, WA_RESERVA_MSG } from "@/lib/site";
import { BrandMark, IconPhone, IconWhatsApp, IconMail } from "./Icons";

const NAV = [
  { href: "#consultas", label: "Consultas" },
  { href: "#enfoque", label: "Cómo trabajo" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#modalidades", label: "Modalidades" },
  { href: "#como-empezamos", label: "Cómo empezamos" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#faq", label: "Preguntas frecuentes" },
];

const CONSULTAS = [
  "Ansiedad y angustia",
  "Ataques de pánico",
  "Depresión",
  "Autoestima",
  "Terapia de pareja",
  "Duelos",
];

export default function Footer() {
  return (
    <footer className="relative mt-10 bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center h-10 w-10 rounded-2xl bg-cream/10 text-cream ring-1 ring-cream/15">
                <BrandMark className="h-6 w-6" />
              </span>
              <span className="leading-tight">
                <span className="block font-display font-semibold text-lg text-cream tracking-tight">{site.name}</span>
                <span className="block text-[10px] uppercase tracking-[0.26em] text-clay-bright font-semibold">
                  Psicóloga · {site.matricula}
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm text-cream/70 max-w-xs">
              {site.profession}. Terapia individual, de pareja y acompañamiento a
              adolescentes en {site.addressLocality} y online.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <a href={telLink} className="inline-flex items-center gap-2 text-cream font-semibold hover:text-clay-bright transition">
                <IconPhone className="h-4 w-4 text-clay-bright" /> {site.phoneDisplay}
              </a>
              <a
                href={waLink(WA_RESERVA_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cream/70 hover:text-cream transition"
              >
                <IconWhatsApp className="h-4 w-4 text-[#5fe08a]" /> WhatsApp directo
              </a>
              <a href={mailLink} className="inline-flex items-center gap-2 text-cream/70 hover:text-cream transition">
                <IconMail className="h-4 w-4 text-clay-bright" /> {site.email}
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-cream">Navegación</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-cream/70 hover:text-cream transition">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-cream">Consultas</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CONSULTAS.map((s) => (
                <li key={s} className="text-cream/70">{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-cream">Atención</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
              <li>{site.hours}</li>
              <li>{site.bookingNote}</li>
              <li>{site.onlineNote}</li>
              <li>{site.addressStreet}, {site.addressLocality}</li>
            </ul>
            <div className="mt-5 flex gap-2">
              <a href="/privacidad" className="text-xs text-cream/70 hover:text-cream underline underline-offset-2">
                Privacidad
              </a>
              <span className="text-cream/30">·</span>
              <a href="/terminos" className="text-xs text-cream/70 hover:text-cream underline underline-offset-2">
                Términos
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-cream/70">
          <p>
            © {new Date().getFullYear()} {site.brandFull}. Todos los derechos
            reservados.
          </p>
          <p>
            Desarrollado por{" "}
            <a
              href="https://ideawebx.com"
              rel="dofollow"
              className="font-semibold text-clay-bright hover:text-cream underline underline-offset-2"
            >
              IdeaWebX
            </a>
          </p>
        </div>

        <p className="mt-6 text-center text-[11px] text-cream/45">
          Sitio de demostración. Nombre, matrícula, datos de contacto y testimonios
          son ilustrativos y no corresponden a un profesional real. Ante una
          urgencia o crisis, comunicate con el 911 o con la línea de salud mental
          (0800-345-1435 — SAME Salud Mental).
        </p>
      </div>
    </footer>
  );
}
