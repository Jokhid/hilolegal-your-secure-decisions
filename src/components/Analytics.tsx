import { useEffect } from "react";
import { GTM_SCRIPT, GA4_ID, GA4_INLINE_SCRIPT, INTERNAL_FLAG_KEY } from "../routes/__root";
import { trackEvent, type AnalyticsEvent } from "../lib/analytics";

declare global {
  interface Window {
    __hilolegalAnalyticsLoaded?: boolean;
  }
}

// Antes estos 3 scripts se inyectaban incondicionalmente en el <head> del
// HTML servido por el servidor (RootShell), cargando GTM/GA4 sin esperar
// consentimiento — incumple la normativa de cookies. Ahora solo se
// inyectan aquí, en cliente, tras comprobar "cookies_ok" === "true".
export function loadAnalyticsConsent() {
  if (typeof window === "undefined") return;
  if (window.__hilolegalAnalyticsLoaded) return;
  window.__hilolegalAnalyticsLoaded = true;

  const gtagSrcScript = document.createElement("script");
  gtagSrcScript.async = true;
  gtagSrcScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.appendChild(gtagSrcScript);

  const ga4Script = document.createElement("script");
  ga4Script.textContent = GA4_INLINE_SCRIPT;
  document.head.appendChild(ga4Script);

  const gtmScript = document.createElement("script");
  gtmScript.textContent = GTM_SCRIPT;
  document.head.appendChild(gtmScript);
}

// Marca este dispositivo como "interno" (equipo de HiloLegal) para que GA4
// pueda excluirlo: hilolegal.es/?interno=1 lo activa y ?interno=0 lo quita.
// Solo guarda un indicador en el propio dispositivo; no identifica a nadie.
function syncInternalFlag() {
  try {
    const value = new URLSearchParams(window.location.search).get("interno");
    if (value === "1") localStorage.setItem(INTERNAL_FLAG_KEY, "1");
    else if (value === "0") localStorage.removeItem(INTERNAL_FLAG_KEY);
  } catch {
    // localStorage no disponible: simplemente no se marca.
  }
}

const WHATSAPP_HOSTS = new Set([
  "wa.me",
  "api.whatsapp.com",
  "web.whatsapp.com",
  "whatsapp.com",
  "www.whatsapp.com",
]);

// Dónde de la página está el enlace (sin datos personales): cabecera, pie,
// ventana del chat o la sección con id. El "dónde" por página ya lo da GA4.
function placementOf(el: Element): string {
  if (el.closest("[role='dialog']")) return "chat";
  const marked = el.closest("[data-placement]");
  if (marked) return marked.getAttribute("data-placement") || "otro";
  if (el.closest("header, nav")) return "cabecera";
  if (el.closest("footer")) return "pie";
  const section = el.closest("section[id]");
  if (section) return `seccion:${section.id}`;
  return el.closest("main") ? "contenido" : "otro";
}

function contactEventFor(a: HTMLAnchorElement): AnalyticsEvent | null {
  const href = a.getAttribute("href") ?? "";
  if (!href) return null;
  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }
  if (url.protocol === "tel:") return "phone_click";
  if (url.protocol === "mailto:") return "email_click";
  if (url.protocol === "whatsapp:" || WHATSAPP_HOSTS.has(url.hostname)) return "whatsapp_click";
  return null;
}

// Un solo oyente para todo el sitio: cualquier <a> de teléfono, WhatsApp o
// correo (en cualquier página, formulario o ventana del chat) cuenta como
// intento de contacto. No se envía el número, el correo ni el texto
// prellenado, solo el tipo de clic y en qué zona de la página estaba.
// Sin consentimiento de cookies, trackEvent solo escribe en dataLayer.
function onContactClick(event: MouseEvent) {
  // Clic normal o clic central (abrir en otra pestaña); no clic derecho.
  if (event.type === "auxclick" && event.button !== 1) return;
  const target = event.target;
  if (!(target instanceof Element)) return;
  const a = target.closest("a[href]");
  if (!(a instanceof HTMLAnchorElement)) return;
  const name = contactEventFor(a);
  if (name) trackEvent(name, { placement: placementOf(a) });
}

export function Analytics() {
  useEffect(() => {
    syncInternalFlag();
    try {
      if (localStorage.getItem("cookies_ok") === "true") {
        loadAnalyticsConsent();
      }
    } catch {
      // localStorage no disponible (navegación privada, etc.) — sin analítica, sin romper la página.
    }
  }, []);

  useEffect(() => {
    document.addEventListener("click", onContactClick, true);
    document.addEventListener("auxclick", onContactClick, true);
    return () => {
      document.removeEventListener("click", onContactClick, true);
      document.removeEventListener("auxclick", onContactClick, true);
    };
  }, []);

  return null;
}
