// =============================================================
//  DATOS DEL PROFESIONAL — editá todo acá para adaptar el sitio.
//  Nombre, matrícula, teléfono, dirección y reseñas son FICTICIOS (demo).
// =============================================================

export const site = {
  name: "Camila Funes",
  legalName: "Lic. Camila Funes",
  brandFull: "Lic. Camila Funes — Psicóloga",
  profession: "Psicóloga clínica",
  matricula: "M.N. 48.215",
  tagline: "Psicología clínica · Adultos y adolescentes",
  claim:
    "Un espacio confidencial y sin juicios para entender lo que te pasa, atravesar lo que duele y volver a sentirte vos. Terapia individual, de pareja y acompañamiento — presencial en CABA u online, donde estés.",

  // Contacto (placeholders — reemplazar por los reales)
  phoneDisplay: "+54 9 11 5555-0142",
  phoneRaw: "+5491155550142",
  whatsappRaw: "5491155550142", // sin + ni espacios, para wa.me
  email: "hola@camilafunes.com.ar",

  // Ubicación
  city: "Ciudad Autónoma de Buenos Aires",
  region: "Recoleta, CABA",
  addressStreet: "Av. Callao 1180, Piso 4",
  addressLocality: "Recoleta, CABA",
  addressRegion: "Buenos Aires",
  postalCode: "C1023",
  country: "AR",
  geo: { lat: -34.5995, lng: -58.3923 },

  hours: "Lun a Vie de 9 a 20 h · Sáb de 9 a 13 h",
  bookingNote: "Primera consulta de orientación sin cargo",
  onlineNote: "Sesiones online a todo el país y el exterior",

  // Redes (placeholders)
  instagram: "https://instagram.com/",
  linkedin: "https://linkedin.com/",

  // SEO
  url: "https://demo-psicologia-v1.ideawebx.com",
  locale: "es_AR",
};

export const waLink = (msg?: string) =>
  `https://wa.me/${site.whatsappRaw}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;

export const telLink = `tel:${site.phoneRaw}`;
export const mailLink = `mailto:${site.email}`;

export const WA_DEFAULT_MSG =
  "Hola Camila 👋 Quería hacerte una consulta. ¿Me ayudás?";

export const WA_RESERVA_MSG =
  "Hola Camila 👋 Quiero agendar la primera consulta de orientación. ¿Qué disponibilidad tenés?";

export const WA_ONLINE_MSG =
  "Hola Camila 👋 Me interesa hacer terapia online. ¿Cómo es la modalidad y la disponibilidad?";
