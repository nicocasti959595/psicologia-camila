import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

/* ---------- Logo: brote / hoja (crecimiento) ---------- */
export function BrandMark(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      {/* tallo */}
      <path d="M12 21v-8.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      {/* hoja izquierda */}
      <path
        d="M12 14.5C12 11 9.7 8.4 6 8c-.5 3.6 1.6 6.3 6 6.5z"
        fill="currentColor"
        opacity="0.9"
      />
      {/* hoja derecha (más alta) */}
      <path
        d="M12 12.5C12 8.2 14.8 5 19 4.5c.6 4.3-2 7.7-7 8z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ---------- Especialidades ---------- */
// Ansiedad: ondas que se calman
export function IconAnxiety(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M3 9c1.5-2 3-2 4.5 0S10.5 11 12 9s3-2 4.5 0S19.5 11 21 9" />
      <path d="M4 14c1.2-1.3 2.4-1.3 3.6 0S10 15.3 12 14c1.3-.8 2.4-.8 3.6 0" />
      <path d="M6 18.5c1-.8 2-.8 3 0s2 .8 3 0" />
    </svg>
  );
}
// Pánico: corazón con pulso, contenido
export function IconPanic(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M12 20.3S4.5 15.8 4.5 10.2A3.7 3.7 0 0 1 12 8.3a3.7 3.7 0 0 1 7.5 1.9c0 1.3-.4 2.5-1.1 3.6" />
      <path d="M8 12.2h2l1.4-2.6 1.6 4.2 1.2-2.1H17" />
    </svg>
  );
}
// Estado de ánimo: sol que asoma sobre el horizonte
export function IconMood(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M3 16.5h18" />
      <path d="M7.5 16.5a4.5 4.5 0 0 1 9 0" />
      <path d="M12 5.5V7M5.6 8.1l1 1M18.4 8.1l-1 1M3.5 16.5H2M22 16.5h-1.5" />
    </svg>
  );
}
// Autoestima: persona con destello / valoración
export function IconSelfesteem(props: P) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M6 20a6 6 0 0 1 12 0" />
      <path d="M18.5 4.2l.5 1.4 1.4.5-1.4.5-.5 1.4-.5-1.4-1.4-.5 1.4-.5z" fill="currentColor" stroke="none" />
    </svg>
  );
}
// Burnout: batería baja / energía
export function IconBurnout(props: P) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="8" width="15" height="8" rx="2" />
      <path d="M21 11v2" />
      <path d="M11.5 9.5L9 12.5h2.2L9.5 15" />
    </svg>
  );
}
// Duelo: hoja que cae / sostener
export function IconGrief(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M14.5 3.5c1.2 4-.4 7.6-4.6 8.4-1.4-3.7.3-7.4 4.6-8.4z" />
      <path d="M11.2 11.5c-.6 1.6-1 3.3-1.2 5.2" />
      <path d="M4 20c2-1.4 4.2-2.1 6.6-2.1 2.4 0 4.6.7 6.6 2.1" />
    </svg>
  );
}
// Vínculos: dos personas conectadas
export function IconBonds(props: P) {
  return (
    <svg {...base} {...props}>
      <circle cx="8" cy="8.5" r="2.6" />
      <circle cx="16" cy="8.5" r="2.6" />
      <path d="M3.5 19a4.5 4.5 0 0 1 8-2.8" />
      <path d="M12.5 16.2A4.5 4.5 0 0 1 20.5 19" />
    </svg>
  );
}
// Pareja: dos corazones / dos personas
export function IconCouple(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M8.4 19.5s-4.8-3-4.8-6.7A2.9 2.9 0 0 1 8.4 10a2.9 2.9 0 0 1 4.8 2.2c0 .6-.1 1.2-.4 1.7" />
      <path d="M14.5 14.4c1.7-1.4 3.4-3.1 3.4-5.3a2.4 2.4 0 0 0-4-1.7 2.4 2.4 0 0 0-4 .2" />
    </svg>
  );
}

/* ---------- Enfoque (cómo trabajo) ---------- */
export function IconConfidential(props: P) {
  return (
    <svg {...base} {...props}>
      <rect x="5" y="10.5" width="14" height="9" rx="2" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
      <circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function IconNoJudge(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M12 20.3S4.5 15.8 4.5 10.2A3.7 3.7 0 0 1 12 8.3a3.7 3.7 0 0 1 7.5 1.9c0 5.6-7.5 10.1-7.5 10.1z" />
    </svg>
  );
}
export function IconPace(props: P) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}
export function IconEvidence(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M12 7.5a4 4 0 0 0-4 4c0 1.4.7 2.4 1.6 3.2.5.5.9 1 .9 1.8h3c0-.8.4-1.3.9-1.8.9-.8 1.6-1.8 1.6-3.2a4 4 0 0 0-4-4z" />
      <path d="M10.5 19.5h3M11 21h2" />
      <path d="M12 4.5V6M5.5 7l1 .8M18.5 7l-1 .8" />
    </svg>
  );
}
export function IconTools(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M14.5 6.5a3.2 3.2 0 0 0-4 4.1l-5 5a1.6 1.6 0 0 0 2.3 2.3l5-5a3.2 3.2 0 0 0 4.1-4l-2 2-1.7-.4-.4-1.7z" />
    </svg>
  );
}
export function IconFollowup(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12a8 8 0 1 1 2.3 5.6" />
      <path d="M4 18v-3.5h3.5" />
      <path d="M9.5 12.5l1.8 1.8 3.4-3.6" />
    </svg>
  );
}

/* ---------- Modalidades ---------- */
export function IconIndividual(props: P) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="8" r="3.3" />
      <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
    </svg>
  );
}
export function IconTeen(props: P) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="8" r="2.7" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
      <path d="M16.5 11v6M13.5 14h6" />
    </svg>
  );
}
export function IconOnline(props: P) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="11" rx="2" />
      <path d="M8 20h8M12 16v4" />
      <path d="M10.5 8.4v4l3.2-2z" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function IconFirstVisit(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M20.5 11.5a7.5 7.5 0 1 1-3.2-6.1" />
      <path d="M9.5 11.5l2.2 2.2L21 5.3" />
    </svg>
  );
}
export function IconBrief(props: P) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ---------- Genéricos ---------- */
export function IconSparkle(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2l1.8 5.6L19.5 9.4 13.8 11.2 12 16.8l-1.8-5.6L4.5 9.4l5.7-1.8z" />
    </svg>
  );
}
export function IconPhone(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M5 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4z" />
    </svg>
  );
}
export function IconMail(props: P) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M4 7l8 5.5L20 7" />
    </svg>
  );
}
export function IconWhatsApp(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.13c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.16 8.16 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.25 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
    </svg>
  );
}
export function IconArrow(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}
export function IconCheck(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  );
}
export function IconStar(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.5l2.9 5.9 6.5.95-4.7 4.6 1.1 6.5L12 17.9 6.2 20.95l1.1-6.5-4.7-4.6 6.5-.95z" />
    </svg>
  );
}
export function IconClock(props: P) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}
export function IconMap(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}
export function IconQuote(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M9.5 6C6.5 7 5 9.4 5 13v5h5v-5H7.6c0-2 .9-3.4 2.7-4L9.5 6zm9 0c-3 1-4.5 3.4-4.5 7v5h5v-5h-2.4c0-2 .9-3.4 2.7-4L18.5 6z" />
    </svg>
  );
}

export const iconMap = {
  // especialidades
  anxiety: IconAnxiety,
  panic: IconPanic,
  mood: IconMood,
  selfesteem: IconSelfesteem,
  burnout: IconBurnout,
  grief: IconGrief,
  bonds: IconBonds,
  couple: IconCouple,
  // enfoque
  confidential: IconConfidential,
  nojudge: IconNoJudge,
  pace: IconPace,
  evidence: IconEvidence,
  tools: IconTools,
  followup: IconFollowup,
  // modalidades
  individual: IconIndividual,
  teen: IconTeen,
  online: IconOnline,
  firstvisit: IconFirstVisit,
  brief: IconBrief,
} as const;
