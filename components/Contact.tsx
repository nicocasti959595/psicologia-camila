"use client";

import { useState } from "react";
import { site, waLink, telLink, mailLink } from "@/lib/site";
import { IconWhatsApp, IconPhone, IconMap, IconClock, IconArrow, IconMail } from "./Icons";

const MOTIVOS = [
  "Ansiedad / angustia",
  "Ataques de pánico",
  "Estado de ánimo / depresión",
  "Autoestima / autoconocimiento",
  "Estrés / agotamiento",
  "Duelo o pérdida",
  "Vínculos / familia",
  "Terapia de pareja",
  "Acompañamiento adolescente",
  "Aún no lo tengo claro",
];

const MODALIDADES = ["Presencial (Recoleta)", "Online (videollamada)", "Me da igual / a definir"];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    motivo: MOTIVOS[0],
    modalidad: MODALIDADES[0],
    message: "",
    company: "", // honeypot
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.company) return; // bot
    const msg =
      `Hola ${site.name} 👋 Quiero coordinar una consulta.%0A` +
      `%0A• Nombre: ${form.name || "-"}` +
      `%0A• Teléfono: ${form.phone || "-"}` +
      `%0A• Motivo: ${form.motivo}` +
      `%0A• Modalidad: ${form.modalidad}` +
      (form.message ? `%0A• Comentario: ${form.message}` : "");
    window.open(`https://wa.me/${site.whatsappRaw}?text=${msg}`, "_blank");
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <section id="contacto" className="relative py-20 sm:py-28 overflow-hidden bg-sand/40">
      <div className="absolute right-0 top-0 -z-10 h-96 w-96 rounded-full bg-pine/8 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-clay-deep">
            Escribime
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-ink">
            Estoy a un mensaje de distancia
          </h2>
          <p className="mt-4 text-muted">
            Completá el formulario y se abre WhatsApp con todo listo para coordinar
            tu primera consulta. También podés escribirme o llamarme directamente.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-5 gap-6">
          {/* Form */}
          <form
            onSubmit={onSubmit}
            className="lg:col-span-3 glass rounded-[2rem] p-6 sm:p-8 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Nombre">
                <input
                  required
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Tu nombre"
                  className="inp"
                />
              </Field>
              <Field label="Teléfono">
                <input
                  required
                  value={form.phone}
                  onChange={set("phone")}
                  placeholder="11 5555-5555"
                  className="inp"
                  inputMode="tel"
                />
              </Field>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="¿Qué te gustaría trabajar?">
                <select value={form.motivo} onChange={set("motivo")} className="inp">
                  {MOTIVOS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Modalidad">
                <select value={form.modalidad} onChange={set("modalidad")} className="inp">
                  {MODALIDADES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="¿Querés contarme algo más? (opcional)">
              <textarea
                value={form.message}
                onChange={set("message")}
                rows={3}
                placeholder="Lo que quieras compartir para llegar al primer encuentro."
                className="inp resize-none"
              />
            </Field>

            {/* honeypot */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.company}
              onChange={set("company")}
              className="hidden"
              aria-hidden="true"
            />

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-pine px-6 py-4 text-base font-semibold text-cream hover:bg-pine-bright transition shadow-lg shadow-pine/25"
            >
              <IconWhatsApp className="h-5 w-5" />
              Enviar por WhatsApp
              <IconArrow className="h-4 w-4" />
            </button>
            <p className="text-center text-xs text-muted">
              Al enviar aceptás ser contactada/o por este medio. Tus datos son
              tratados con confidencialidad. Ver{" "}
              <a href="/privacidad" className="underline underline-offset-2 hover:text-pine">
                privacidad
              </a>
              .
            </p>
          </form>

          {/* Info */}
          <div className="lg:col-span-2 space-y-4">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-line bg-cream p-5 hover:border-pine/40 transition"
            >
              <span className="grid place-items-center h-12 w-12 rounded-xl bg-[#25D366]/15 text-[#1c8b46] ring-1 ring-[#25D366]/30">
                <IconWhatsApp className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs text-muted">WhatsApp directo</p>
                <p className="font-display font-bold text-ink">{site.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={telLink}
              className="flex items-center gap-4 rounded-2xl border border-line bg-cream p-5 hover:border-pine/40 transition"
            >
              <span className="grid place-items-center h-12 w-12 rounded-xl bg-pine/8 text-pine ring-1 ring-pine/15">
                <IconPhone className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs text-muted">Teléfono</p>
                <p className="font-display font-bold text-ink">{site.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={mailLink}
              className="flex items-center gap-4 rounded-2xl border border-line bg-cream p-5 hover:border-pine/40 transition"
            >
              <span className="grid place-items-center h-12 w-12 rounded-xl bg-pine/8 text-pine ring-1 ring-pine/15">
                <IconMail className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs text-muted">Email</p>
                <p className="font-semibold text-ink break-all">{site.email}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-line bg-cream p-5">
              <span className="grid place-items-center h-12 w-12 rounded-xl bg-pine/8 text-pine ring-1 ring-pine/15">
                <IconClock className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs text-muted">Horario de atención</p>
                <p className="font-semibold text-ink">{site.hours}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-line bg-cream p-5">
              <span className="grid place-items-center h-12 w-12 rounded-xl bg-pine/8 text-pine ring-1 ring-pine/15">
                <IconMap className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs text-muted">Consultorio</p>
                <p className="font-semibold text-ink">{site.addressStreet}</p>
                <p className="text-xs text-muted">{site.addressLocality}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .inp {
          width: 100%;
          border-radius: 0.85rem;
          border: 1px solid var(--color-line);
          background: #fffdf9;
          padding: 0.75rem 0.9rem;
          font-size: 0.95rem;
          color: #25332c;
          outline: none;
          transition: border-color .2s, box-shadow .2s;
        }
        .inp::placeholder { color: #9a8f7e; }
        .inp:focus {
          border-color: var(--color-pine);
          box-shadow: 0 0 0 3px rgba(47,93,79,0.15);
        }
      `}</style>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-soft">{label}</span>
      {children}
    </label>
  );
}
