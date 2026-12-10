"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Offering() {
  const { content } = useLanguage();
  const { offering } = content;

  return (
    <section id="angebot" className="border-t border-foreground/10 bg-surface/50">
      <div className="mx-auto max-w-content px-6 py-20 md:py-28">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
          {offering.eyebrow}
        </p>
        <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
          {offering.headline}
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-muted">{offering.intro}</p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {offering.packages.map((pkg) => (
            <div
              key={pkg.title}
              className="flex flex-col rounded-2xl border border-foreground/10 bg-background p-6 md:p-8"
            >
              <div className="mb-5 h-12 w-12 rounded-lg border border-dashed border-foreground/20 bg-surface" />
              <h3 className="font-display text-xl font-semibold">{pkg.title}</h3>
              <p className="mt-3 text-sm text-muted">{pkg.description}</p>
              <ul className="mt-6 space-y-3">
                {pkg.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-accent/30 bg-background p-6 md:p-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            {offering.pricingLabel}
          </p>
          <p className="mt-3 max-w-2xl text-sm text-muted">{offering.pricingNote}</p>
        </div>
      </div>
    </section>
  );
}
