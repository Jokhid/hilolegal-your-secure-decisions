import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { trackEvent } from "@/lib/analytics";
import { PHONE_DISPLAY, PHONE_HREF, whatsappTextForPath, whatsappUrl } from "@/lib/contact";

/** Barra fija en la parte inferior del móvil con los tres accesos al
 *  despacho: llamar, WhatsApp y que te llamen (lleva al formulario de la
 *  página). Solo se ve por debajo de 768 px; en escritorio el teléfono va en
 *  la cabecera. Se esconde mientras se escribe en un campo, para no tapar el
 *  teclado ni el formulario. */
export function MobileContactBar() {
  const { pathname } = useLocation();
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const isField = (t: EventTarget | null) =>
      t instanceof HTMLElement && t.matches("input, textarea, select, [contenteditable='true']");
    const onIn = (e: FocusEvent) => {
      if (isField(e.target)) setTyping(true);
    };
    const onOut = () => setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  function goToForm(e: React.MouseEvent<HTMLAnchorElement>) {
    trackEvent("cta_contact", { location: "barra_movil", channel: "form" });
    // Si la página tiene su propio formulario, se baja a él sin recargar; si
    // no (el blog, por ejemplo), el enlace lleva al formulario de la portada.
    const target = document.getElementById("contact");
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  return (
    <nav
      aria-label="Contacto rápido"
      data-placement="barra-movil"
      aria-hidden={typing || undefined}
      className={`mobile-contact-bar no-print md:hidden${typing ? " mobile-contact-bar--hidden" : ""}`}
    >
      <a href={PHONE_HREF} className="mobile-contact-bar__btn mobile-contact-bar__btn--primary" tabIndex={typing ? -1 : undefined}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
        </svg>
        <span>Llamar</span>
        <span className="sr-only"> al {PHONE_DISPLAY}</span>
      </a>
      <a
        href={whatsappUrl(whatsappTextForPath(pathname))}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-contact-bar__btn"
        tabIndex={typing ? -1 : undefined}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.5 8.5 0 1 1 21 11.5z" />
        </svg>
        <span>WhatsApp</span>
        <span className="sr-only"> (se abre en una pestaña nueva)</span>
      </a>
      <a href="/#contact" onClick={goToForm} className="mobile-contact-bar__btn" tabIndex={typing ? -1 : undefined}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
        <span>Te llamamos</span>
      </a>
    </nav>
  );
}
