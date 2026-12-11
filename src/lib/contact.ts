/** Datos de contacto compartidos por la web. Un único sitio donde cambiar el
 *  teléfono, el horario o el plazo de respuesta (confirmados por el despacho). */

export const PHONE_DISPLAY = "647 50 60 40";
export const PHONE_TEL = "+34647506040";
export const PHONE_HREF = `tel:${PHONE_TEL}`;

/** Horario de atención telefónica, de lunes a viernes. */
export const PHONE_HOURS = "de 8:30 a 14:00 y de 17:00 a 20:00";
export const PHONE_DAYS = "de lunes a viernes";

/** Plazo de respuesta que el despacho puede cumplir. */
export const RESPONSE_TIME = "24 horas laborables";

const WHATSAPP_NUMBER = "34647506040";

/** Mensaje de WhatsApp por defecto: la persona solo tiene que completarlo. */
export const WHATSAPP_DEFAULT_TEXT = "Hola, quiero consultar sobre ";

export function whatsappUrl(text: string = WHATSAPP_DEFAULT_TEXT): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Mensaje de WhatsApp de la barra móvil según la página, igual que el del
 *  botón de WhatsApp de cada cabecera (si la página no tiene uno propio,
 *  se usa el genérico). */
export function whatsappTextForPath(pathname: string): string {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p.startsWith("/administracion-fincas")) return "Quiero información sobre administración de fincas";
  if (p === "/derecho-familia") return "Quiero información sobre una herencia o un divorcio";
  if (p === "/derecho-penal") return "Necesito asesoramiento en un procedimiento penal";
  if (p === "/derecho-administrativo") return "Tengo una sanción o expediente con la Administración";
  if (p === "/antes-de-firmar-arras") return "Quiero revisar mi contrato de arras antes de firmar";
  if (p === "/simulador-hipoteca") return "Quiero información sobre mi hipoteca";
  if (p === "/ahorro-potencial") return "Quiero información sobre mi ahorro";
  return WHATSAPP_DEFAULT_TEXT;
}
