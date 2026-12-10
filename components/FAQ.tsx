"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function FAQ() {
  const { content } = useLanguage();
  const { faq } = content;

  return (
    <section id="faq" className="border-t border-foreground/10 bg-surface/50">
      <div className="mx-auto max-w-content px-6 py-20 md:py-28">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
          {faq.eyebrow}
        </p>
        <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
          {faq.headline}
        </h2>

        <div className="mt-10 max-w-3xl divide-y divide-foreground/10 border-t border-foreground/10">
          {faq.items.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold marker:content-none">
                {item.question}
                <span className="text-xl text-accent transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
