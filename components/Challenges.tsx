"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Challenges() {
  const { content } = useLanguage();
  const { challenges } = content;

  return (
    <section id="herausforderungen" className="border-t border-foreground/10 bg-background">
      <div className="mx-auto max-w-content px-6 py-20 md:py-28">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
          {challenges.eyebrow}
        </p>
        <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
          {challenges.headline}
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-muted">{challenges.intro}</p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {challenges.scenarios.map((scenario) => (
            <div
              key={scenario.title}
              className="rounded-2xl border border-foreground/10 bg-surface p-6 md:p-8"
            >
              <div className="mb-6 aspect-video w-full rounded-xl border border-dashed border-foreground/20 bg-background" />
              <h3 className="font-display text-xl font-semibold">{scenario.title}</h3>
              <p className="mt-3 text-sm text-muted">{scenario.situation}</p>
              <div className="mt-5 flex gap-3 border-t border-foreground/10 pt-5 text-sm">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                <span>{scenario.resolution}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
