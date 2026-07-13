"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function About() {
  const { content } = useLanguage();
  const { about } = content;

  return (
    <section id="ueber-mich" className="border-t border-foreground/10 bg-background">
      <div className="mx-auto grid max-w-content gap-12 px-6 py-20 md:grid-cols-[1fr_1.2fr] md:py-28">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
            {about.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            {about.headline}
          </h2>
          <div className="mt-8 aspect-[4/5] w-full max-w-xs rounded-2xl border border-dashed border-foreground/20 bg-surface" />
        </div>
        <div className="flex flex-col justify-center gap-5">
          {about.paragraphs.map((p) => (
            <p key={p} className="text-lg text-muted">
              {p}
            </p>
          ))}
          <p className="mt-2 font-display text-lg font-semibold text-accent">
            {about.competencies}
          </p>
        </div>
      </div>
    </section>
  );
}
