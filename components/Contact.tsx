"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Contact() {
  const { content } = useLanguage();
  const { contact } = content;

  return (
    <section id="kontakt" className="border-t border-foreground/10 bg-foreground text-background">
      <div className="mx-auto max-w-content px-6 py-20 md:py-28">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
          {contact.eyebrow}
        </p>
        <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
          {contact.headline}
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-background/80">{contact.body}</p>

        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
          <a
            href={`mailto:${contact.email}`}
            className="rounded-full bg-accent px-6 py-3 text-center text-sm font-semibold text-background transition-colors hover:bg-accent-dark"
          >
            {contact.emailLabel} — {contact.email}
          </a>
          <span className="text-sm text-background/60">
            {contact.calendlyLabel} {contact.calendlyNote}
          </span>
        </div>
      </div>
    </section>
  );
}
