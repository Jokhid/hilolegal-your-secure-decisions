// Opiniones reales de la ficha de Google de HiloLegal (Altea). Se copian tal
// como las escribió cada persona, sin retocar ni resumir: incluso los
// descuidos de puntuación se dejan como están, para que coincidan con lo que
// se ve en Google. Leídas de la ficha pública el 03/12/2026.
//
// CÓMO AÑADIR UNA OPINIÓN NUEVA: añadir un objeto al final de la lista
// (copiando el texto de Google) — la nota media y el total se calculan solos a
// partir de ella, así que la lista debe contener TODAS las opiniones de la
// ficha. `topics` decide en qué páginas se muestra: "legal" (Verónica),
// "fincas" (administración de fincas) o "general" (la portada las muestra
// todas, se ponga el tema que se ponga).
//
// No se marcan con JSON-LD (Review / AggregateRating): son opiniones sobre la
// propia empresa publicadas por ella misma, y Google no las admite como
// resultado enriquecido (puede incluso tratarlas como marcado engañoso).

export type GoogleReviewTopic = "legal" | "fincas" | "general";

export type GoogleReview = {
  id: string;
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** Idioma del texto si no es castellano (atributo lang, para lectores de pantalla). */
  lang?: string;
  topics: GoogleReviewTopic[];
};

// Abre la ficha de HiloLegal en Google Maps (CID de la ficha, no cambia).
export const GOOGLE_PROFILE_URL = "https://maps.google.com/?cid=16429618587135050228";

// Enlace para dejar una opinión: el de "Pedir opiniones" de la ficha de
// Google (lleva dentro el identificador de la ficha de HiloLegal). Es el mismo
// que lleva el QR de opiniones. Si se vacía, no se muestra el botón.
export const GOOGLE_WRITE_REVIEW_URL = "https://g.page/r/CfQBV6EOuwHkEAE/review";

export const googleReviews: GoogleReview[] = [
  {
    id: "carmen-fuster",
    name: "Carmen Fuster Caballero",
    rating: 5,
    text: "Cómo presidenta de la comunidad del edificio dónde vivo, contratamos a HiloLegal, para servicios de administración de fincas y legales, estamos muy contentos con ambos, son personas muy competentes y serviciales. Atentos a cualquier problema y dispuestos a solucionarlos con rapidez, llevamos tres años trabajando con la empresa y seguiremos.Gracias HiloLegal.",
    topics: ["fincas"],
  },
  {
    id: "mekoni-rampant",
    name: "MekoniRampant",
    rating: 5,
    text: "HiloLegal lleva administrando la escalera de vecinos poco más de 18 meses y los propietarios estamos muy contentos con su gestión. Ha puesto orden en el caos de papeleo de más de 5 años  y ha resuelto las dudas de todes. Muy recomendable",
    topics: ["fincas"],
  },
  {
    id: "angela",
    name: "Angela",
    rating: 5,
    text: "Serios,Profesionales,Empaticos y muy Humanos.MUY RECOMENDABLES",
    topics: ["general"],
  },
  {
    id: "srg",
    name: "Srg",
    rating: 5,
    text: "Muy contenta con el trato recibido y del resultado de su trabajo.  La defensa que hizo Verónica en mi caso fue increíble . Gracias por todo.",
    topics: ["legal"],
  },
  {
    // Escrita en valenciano; es el texto original, no la traducción de Google.
    id: "cristian-llopis",
    name: "Cristian Llopis",
    rating: 5,
    text: "Vaig contactar amb ella arran d'un accident de trànsit amb un vehicle d'empresa. Des del primer moment, el tracte va ser molt proper. Ens va atendre ràpidament i de seguida ens va explicar com havíem de procedir davant la situació plantejada. Verònica ha estat molt professional, sempre atenta i disposada a explicar tot el procés, tant per telèfon com en persona, així com a gestionar el tràmit i la resolució del cas.",
    lang: "ca",
    topics: ["legal"],
  },
];

/** Total y nota media de TODAS las opiniones de la ficha (no solo de las que se muestran). */
export function googleReviewsSummary() {
  const count = googleReviews.length;
  const average = count ? googleReviews.reduce((sum, r) => sum + r.rating, 0) / count : 0;
  return { count, average };
}

export function googleReviewsFor(topic: GoogleReviewTopic) {
  return googleReviews.filter((r) => r.topics.includes(topic));
}
