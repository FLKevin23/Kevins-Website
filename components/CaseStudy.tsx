"use client";

import { useLanguage } from "@/lib/LanguageContext";

function ResultCard({
  title,
  before,
  after,
}: {
  title: string;
  before: string;
  after: string[];
}) {
  return (
    <div className="rounded-2xl border border-foreground/10 bg-surface p-6 md:p-8">
      <h3 className="font-display text-xl font-semibold">{title}</h3>
      <p className="mt-3 text-sm text-muted">{before}</p>
      <ul className="mt-5 space-y-3">
        {after.map((item) => (
          <li key={item} className="flex gap-3 text-sm">
            <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CaseStudy() {
  const { content } = useLanguage();
  const { caseStudy } = content;

  return (
    <section id="case-study" className="border-t border-foreground/10 bg-background">
      <div className="mx-auto max-w-content px-6 py-20 md:py-28">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
          {caseStudy.eyebrow}
        </p>
        <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
          {caseStudy.headline}
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-muted">{caseStudy.intro}</p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <ResultCard
            title={caseStudy.website.title}
            before={caseStudy.website.before}
            after={caseStudy.website.after}
          />
          <ResultCard
            title={caseStudy.compliance.title}
            before={caseStudy.compliance.before}
            after={caseStudy.compliance.after}
          />
        </div>
      </div>
    </section>
  );
}
