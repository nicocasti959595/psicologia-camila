// =============================================================
//  CONTENIDO DE LA WEB — especialidades, enfoque, FAQ, etc.
//  Todo editable para adaptar el sitio a cada profesional.
// =============================================================

export type SpecIcon =
  | "anxiety"
  | "panic"
  | "mood"
  | "selfesteem"
  | "burnout"
  | "grief"
  | "bonds"
  | "couple";

// Especialidades / motivos de consulta (grilla principal)
export const specialties: {
  icon: SpecIcon;
  title: string;
  desc: string;
  tags: string[];
}[] = [
  {
    icon: "anxiety",
    title: "Ansiedad y angustia",
    desc: "Preocupación constante, una mente que no frena, tensión en el cuerpo o esa sensación de que algo malo va a pasar. Trabajamos para que recuperes la calma.",
    tags: ["Preocupación", "Insomnio"],
  },
  {
    icon: "panic",
    title: "Ataques de pánico",
    desc: "Crisis de pánico, taquicardia, miedo a que vuelva a pasar. Aprendés a entender qué te ocurre y herramientas concretas para atravesar y prevenir los episodios.",
    tags: ["Crisis", "Miedos"],
  },
  {
    icon: "mood",
    title: "Depresión y estado de ánimo",
    desc: "Desgano, tristeza que no se va, perder el interés en lo que antes disfrutabas. Un espacio para entender qué te está pasando y reconstruir, de a poco.",
    tags: ["Tristeza", "Desmotivación"],
  },
  {
    icon: "selfesteem",
    title: "Autoestima y autoconocimiento",
    desc: "Inseguridad, autoexigencia, sentir que nunca alcanza. Trabajamos en cómo te tratás y te mirás para que puedas vincularte mejor con vos y con los demás.",
    tags: ["Autoexigencia", "Inseguridad"],
  },
  {
    icon: "burnout",
    title: "Estrés y agotamiento",
    desc: "Sobrecarga, burnout laboral, no poder desconectar. Revisamos hábitos, límites y prioridades para que dejes de funcionar en piloto automático.",
    tags: ["Burnout", "Límites"],
  },
  {
    icon: "grief",
    title: "Duelos y pérdidas",
    desc: "La muerte de un ser querido, una separación, un cambio que dejó un vacío. Un acompañamiento respetuoso para transitar el dolor a tu tiempo.",
    tags: ["Pérdidas", "Cambios"],
  },
  {
    icon: "bonds",
    title: "Vínculos y relaciones",
    desc: "Conflictos familiares, dificultades para poner límites o relacionarte, patrones que se repiten. Entendés tu manera de vincularte y la transformás.",
    tags: ["Familia", "Límites"],
  },
  {
    icon: "couple",
    title: "Terapia de pareja",
    desc: "Comunicación que se traba, peleas que se repiten, decisiones difíciles. Un espacio para los dos, con reglas claras y sin que nadie quede del lado del culpable.",
    tags: ["Comunicación", "Crisis"],
  },
];

// Cómo trabajo (mi enfoque)
export const approach: {
  icon:
    | "confidential"
    | "nojudge"
    | "pace"
    | "evidence"
    | "tools"
    | "followup";
  title: string;
  desc: string;
}[] = [
  { icon: "confidential", title: "Un espacio confidencial", desc: "Todo lo que hablamos queda entre nosotras. El secreto profesional es la base para que puedas decir lo que necesites con total libertad." },
  { icon: "nojudge", title: "Sin juzgarte", desc: "No vengo a decirte qué está bien o mal. Vengo a escucharte y a acompañarte desde el respeto, sea cual sea tu historia o tu momento." },
  { icon: "pace", title: "A tu ritmo", desc: "Definimos juntas objetivos realistas y avanzamos al ritmo que vos puedas. No hay recetas mágicas ni soluciones apuradas." },
  { icon: "evidence", title: "Enfoque basado en evidencia", desc: "Trabajo desde un enfoque integrativo con base en la terapia cognitivo-conductual, combinando herramientas con eficacia comprobada." },
  { icon: "tools", title: "Herramientas concretas", desc: "Además de comprender lo que te pasa, te llevás recursos prácticos para aplicar entre sesión y sesión, en tu día a día." },
  { icon: "followup", title: "Continuidad y seguimiento", desc: "Revisamos cómo vas, ajustamos el camino y celebramos los avances. Tu proceso es un acompañamiento sostenido, no sesiones sueltas." },
];

// Modalidades de atención
export const modalities: {
  icon: "individual" | "couple" | "teen" | "online" | "firstvisit" | "brief";
  title: string;
  desc: string;
  badge: string;
}[] = [
  { icon: "individual", title: "Terapia individual", desc: "Sesiones para adultos donde trabajamos lo que estés transitando, con un acompañamiento personalizado y sostenido en el tiempo.", badge: "50 min" },
  { icon: "couple", title: "Terapia de pareja", desc: "Un espacio para los dos, con encuadre claro, para mejorar la comunicación y atravesar las crisis sin culpables.", badge: "60 min" },
  { icon: "teen", title: "Adolescentes", desc: "Acompañamiento a adolescentes desde los 13 años, con un encuadre cuidado y comunicación clara con la familia cuando hace falta.", badge: "+13 años" },
  { icon: "online", title: "Sesiones online", desc: "La misma calidad de atención por videollamada, estés donde estés. Ideal si viajás, vivís lejos o preferís tu espacio.", badge: "Videollamada" },
  { icon: "firstvisit", title: "Primera consulta", desc: "Un primer encuentro de orientación sin cargo para conocernos, contarme qué te trae y ver juntas cómo seguir.", badge: "Sin cargo" },
  { icon: "brief", title: "Procesos breves", desc: "Para un objetivo puntual y acotado, armamos un proceso focalizado con una cantidad de sesiones definida de antemano.", badge: "Objetivo claro" },
];

// Cómo empezamos (pasos)
export const steps: { n: string; title: string; desc: string }[] = [
  { n: "01", title: "Me escribís", desc: "Por WhatsApp me contás brevemente qué te trae. No necesitás tener todo claro: para eso es la consulta." },
  { n: "02", title: "Primera consulta", desc: "Nos conocemos en un encuentro de orientación sin cargo. Vemos qué necesitás y si te sentís cómoda para empezar." },
  { n: "03", title: "Armamos un plan", desc: "Definimos objetivos, modalidad (presencial u online) y frecuencia, todo a tu medida y a tu ritmo." },
  { n: "04", title: "Empezás tu proceso", desc: "Comenzamos a trabajar con sesiones sostenidas. Revisamos avances y ajustamos el camino las veces que haga falta." },
];

export const stats: { value: number; suffix: string; label: string; decimals?: number }[] = [
  { value: 10, suffix: "+", label: "años de experiencia" },
  { value: 1200, suffix: "+", label: "procesos acompañados" },
  { value: 100, suffix: "%", label: "confidencial" },
  { value: 4.9, suffix: " ★", label: "valoración media", decimals: 1 },
];

// Temas para el marquee
export const topicsMarquee = [
  "Ansiedad", "Autoestima", "Ataques de pánico", "Depresión", "Estrés",
  "Duelos", "Terapia de pareja", "Vínculos", "Autoconocimiento",
  "Adolescencia", "Burnout",
];

// Obras sociales y formas de pago (banda)
export const coberturas = [
  "Factura para reintegro", "OSDE", "Swiss Medical", "Galeno", "Medifé",
  "Transferencia", "Mercado Pago", "Efectivo",
];

// Formación y credenciales (Sobre mí)
export const credentials = [
  "Lic. en Psicología (UBA)",
  "Matrícula Nacional 48.215",
  "Especialización en Terapia Cognitivo-Conductual",
  "Formación en Terapia de Pareja y Familia",
  "Más de 10 años de práctica clínica",
];

export const testimonials: { name: string; area: string; text: string }[] = [
  {
    name: "M. G.",
    area: "Terapia individual · 34 años",
    text: "Llegué en un momento de mucha ansiedad y sin saber bien qué me pasaba. Camila me ayudó a entenderme sin sentirme juzgada nunca. Hoy tengo herramientas que uso todos los días.",
  },
  {
    name: "L. P.",
    area: "Sesiones online · 41 años",
    text: "Vivo en el interior y la modalidad online fue clave. Pensé que iba a ser frío y fue todo lo contrario: un espacio súper cálido y cuidado. Recomiendo trabajar con ella totalmente.",
  },
  {
    name: "F. y R.",
    area: "Terapia de pareja",
    text: "Llegamos al borde de separarnos. El espacio nos sirvió para volver a escucharnos y dejar de echarnos la culpa. Nos ayudó muchísimo a comunicarnos mejor. Gracias de corazón.",
  },
  {
    name: "C. D.",
    area: "Duelo · 29 años",
    text: "Después de perder a mi mamá no sabía cómo seguir. Camila me acompañó con muchísimo respeto, a mi tiempo, sin apurarme. Sentirme escuchada así hizo toda la diferencia.",
  },
  {
    name: "S. M.",
    area: "Autoestima · 27 años",
    text: "Me costaba ponerme límites y vivía con autoexigencia. En terapia entendí de dónde venía eso y aprendí a tratarme mejor. Salgo de cada sesión sintiéndome más liviana.",
  },
  {
    name: "Mamá de T.",
    area: "Acompañamiento adolescente",
    text: "Mi hijo de 15 estaba muy cerrado. Con Camila encontró un espacio propio y de a poco volvió a hablar en casa. El trato con nosotros como familia fue clarísimo y muy profesional.",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "¿Cómo es la primera consulta?",
    a: "La primera consulta es un encuentro de orientación sin cargo para conocernos. Me contás qué te trae, qué venís sintiendo y qué te gustaría trabajar, y yo te explico cómo trabajo. No hace falta que tengas todo ordenado ni claro: justamente para eso está este primer espacio. Al final vemos juntas si te sentís cómoda para empezar y cómo seguiríamos.",
  },
  {
    q: "¿Las sesiones son presenciales u online?",
    a: "Las dos modalidades. Atiendo de forma presencial en mi consultorio en Recoleta, CABA, y también online por videollamada a todo el país y el exterior. La modalidad online tiene la misma calidad y profundidad que la presencial; muchas personas la eligen por comodidad, distancia o porque prefieren hacer terapia desde su propio espacio. Podés combinar ambas según tu momento.",
  },
  {
    q: "¿Cuánto dura y con qué frecuencia son las sesiones?",
    a: "Las sesiones individuales duran alrededor de 50 minutos y las de pareja, 60. Lo habitual es una frecuencia semanal, sobre todo al comienzo del proceso, porque ayuda a sostener la continuidad y a avanzar. Con el tiempo, según cómo vayas, podemos espaciarlas. La frecuencia siempre la definimos juntas, de acuerdo a lo que necesites y a tu disponibilidad.",
  },
  {
    q: "¿Atendés por obra social o prepaga?",
    a: "La atención es de forma particular. Al finalizar te entrego la factura correspondiente para que puedas gestionar el reintegro con tu obra social o prepaga (OSDE, Swiss Medical, Galeno, Medifé y otras suelen reintegrar una parte de la sesión de psicología). Te recomiendo consultar en tu cobertura el porcentaje y el tope de reintegro vigente. Cualquier duda con el trámite, te ayudo.",
  },
  {
    q: "¿Todo lo que hablamos es confidencial?",
    a: "Sí, absolutamente. Todo lo que sucede en las sesiones está protegido por el secreto profesional, un principio ético y legal de la práctica psicológica. Lo que compartas conmigo no se comparte con nadie. Es la base para que puedas hablar con total libertad y confianza, que es lo que hace posible el trabajo terapéutico.",
  },
  {
    q: "¿Cuánto dura un tratamiento?",
    a: "No hay una respuesta única: depende de lo que vengas a trabajar, de tus objetivos y de tu proceso. Hay consultas que se resuelven en pocas sesiones (procesos breves y focalizados) y procesos más profundos que llevan más tiempo. Lo importante es que vamos revisando juntas cómo vas y hacia dónde querés ir; nunca es un compromiso eterno ni atado.",
  },
  {
    q: "¿Atendés adolescentes y parejas?",
    a: "Sí. Trabajo con adultos, con parejas y también con adolescentes a partir de los 13 años. En el caso de los adolescentes, cuido especialmente el encuadre y la confianza con el chico o la chica, y mantengo una comunicación clara con la familia en lo que corresponde, siempre respetando la intimidad del proceso.",
  },
];

// Zonas / alcance (sección de ubicación)
export const nearby = [
  "Recoleta", "Barrio Norte", "Retiro", "Palermo", "Balvanera",
  "Almagro", "Online: todo el país", "Online: exterior",
];
