import { PHONE_DAYS, PHONE_DISPLAY, PHONE_HOURS, PHONE_HREF, RESPONSE_TIME } from "@/lib/contact";

/** Quién habla: "yo" en las páginas de cada profesional, "nosotros" en la
 *  portada (ver la nota de voz de la auditoría). */
export type Voice = "yo" | "nosotros";

/** Línea bajo el botón principal de un héroe: otra forma de contactar, con
 *  el horario a la vista. En la portada (`flow`) solo se ve en móvil, porque
 *  en escritorio el teléfono va en la cabecera y el collage de la foto no
 *  admite más texto. */
export function HeroPhoneLine({ flow = false, center = false }: { flow?: boolean; center?: boolean }) {
  return (
    <p className={`hero-phone${flow ? " hero-phone--flow" : ""}${center ? " hero-phone--center" : ""}`} data-placement="hero">
      <span>
        o llama al <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
      </span>
      <span className="hero-phone__hours">
        {PHONE_DAYS}, {PHONE_HOURS}
      </span>
    </p>
  );
}

/** Teléfono de la cabecera: icono desde 768 px y número desde 1536 px (en
 *  pantallas más estrechas el número empujaba los enlaces del menú a dos líneas). */
export function HeaderPhone({ tone = "dark" }: { tone?: "dark" | "home" | "light" | "theme" }) {
  return (
    <a
      href={PHONE_HREF}
      className={`header-phone header-phone--${tone} hidden md:inline-flex`}
      aria-label={`Llamar al ${PHONE_DISPLAY}`}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
      </svg>
      <span className="hidden 2xl:inline">{PHONE_DISPLAY}</span>
    </a>
  );
}

/** Lo que pasa al enviar el formulario, dicho antes de enviarlo. */
export function FormPromise({ voice = "yo", className = "" }: { voice?: Voice; className?: string }) {
  return (
    <p className={`form-promise ${className}`.trim()}>
      {voice === "yo" ? "Te llamo" : "Te llamamos"} en menos de {RESPONSE_TIME}. Tus datos solo se usan para responderte.
    </p>
  );
}

/** Mensaje tras enviar el formulario. */
export function FormSuccessText({ voice = "yo" }: { voice?: Voice }) {
  return (
    <>
      Recibido. {voice === "yo" ? "Te llamo" : "Te llamamos"} antes de {RESPONSE_TIME}. Si es urgente, llama ahora al{" "}
      <a href={PHONE_HREF} data-placement="tras-enviar" className="underline underline-offset-4 hover:no-underline">
        {PHONE_DISPLAY}
      </a>
      .
    </>
  );
}
