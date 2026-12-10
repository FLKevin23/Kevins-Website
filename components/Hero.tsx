"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Hero() {
  const { content } = useLanguage();
  const { hero } = content;

  return (
    <section id="top" className="mx-auto max-w-content px-6 pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-accent">
            {hero.eyebrow}
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight md:text-6xl md:leading-tight">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">{hero.subheadline}</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#kontakt"
              className="rounded-full bg-accent px-6 py-3 text-center text-sm font-semibold text-background transition-colors hover:bg-accent-dark"
            >
              {hero.ctaPrimary}
            </a>
            <a
              href="#herausforderungen"
              className="rounded-full border border-foreground/20 px-6 py-3 text-center text-sm font-semibold text-foreground transition-colors hover:border-foreground/40"
            >
              {hero.ctaSecondary}
            </a>
          </div>
          <p className="mt-8 text-sm text-muted">{hero.proofLine}</p>
        </div>
        <div className="aspect-square w-full rounded-2xl border border-dashed border-foreground/20 bg-surface md:aspect-[4/5]" />
      </div>
    </section>
  );
}
