import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  GOOGLE_PROFILE_URL,
  GOOGLE_WRITE_REVIEW_URL,
  googleReviewsSummary,
  type GoogleReview,
} from "../lib/googleReviews";

function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`${rating} de 5 estrellas`}
      className={`flex gap-1 text-lg text-[var(--jch-accent-ink)] ${className}`}
    >
      {Array.from({ length: rating }).map((_, i) => (
        <span key={i} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  );
}

// Sección de opiniones de la ficha de Google de HiloLegal. Cada página pasa su
// propio titular (con su animación "Curtain") y las opiniones que le tocan;
// la nota y el total son siempre los de la ficha entera. Las opiniones están
// en src/lib/googleReviews.ts.
export function GoogleReviews({
  reviews,
  heading,
  id = "opiniones",
  invite,
}: {
  reviews: GoogleReview[];
  heading: ReactNode;
  id?: string;
  invite?: string;
}) {
  const reduce = useReducedMotion();
  const { count, average } = googleReviewsSummary();
  if (reviews.length === 0) return null;

  return (
    <section id={id} className="py-[100px]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div className="min-w-0 flex-1 space-y-4">
            <span className="text-[var(--jch-accent-ink)] font-bold text-xs uppercase tracking-widest">
              Opiniones en Google
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{heading}</h2>
          </div>

          <div className="shrink-0">
            <div className="flex items-center gap-4">
              <span className="text-5xl font-bold tracking-tight tabular-nums">
                {average.toFixed(1).replace(".", ",")}
              </span>
              <div>
                <Stars rating={Math.round(average)} />
                <p className="text-sm text-[var(--jch-muted)] mt-1">
                  {count} {count === 1 ? "opinión" : "opiniones"} en la ficha de HiloLegal
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--jch-accent-ink)] underline underline-offset-4 hover:text-[var(--jch-ink)] transition-colors"
              >
                Ver todas en Google
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
              {GOOGLE_WRITE_REVIEW_URL && (
                <a
                  href={GOOGLE_WRITE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--jch-accent-ink)] underline underline-offset-4 hover:text-[var(--jch-ink)] transition-colors"
                >
                  Deja tu opinión
                  <span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          {reviews.map((r, i) => (
            <motion.article
              key={r.id}
              className="break-inside-avoid mb-6 border border-[var(--jch-line)] p-8 hover:border-[#C5A566] transition-colors"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <Stars rating={r.rating} className="mb-5" />
              <p lang={r.lang} className="text-[var(--jch-muted)] leading-relaxed">
                {r.text}
              </p>
              <div className="mt-6 pt-5 border-t border-[var(--jch-line)]">
                <p className="font-bold text-[var(--jch-ink)]">{r.name}</p>
                <p className="text-xs text-[var(--jch-dim)] mt-1">Opinión en Google</p>
              </div>
            </motion.article>
          ))}
        </div>

        {invite && GOOGLE_WRITE_REVIEW_URL && (
          <p className="mt-4 text-[var(--jch-muted)] leading-relaxed">
            {invite}{" "}
            <a
              href={GOOGLE_WRITE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[var(--jch-accent-ink)] underline underline-offset-4 hover:text-[var(--jch-ink)] transition-colors"
            >
              Deja tu opinión
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
