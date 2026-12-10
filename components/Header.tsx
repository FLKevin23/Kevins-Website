"use client";

import { useLanguage } from "@/lib/LanguageContext";
import LanguageToggle from "./LanguageToggle";

export default function Header() {
  const { content } = useLanguage();

  const links = [
    { href: "#herausforderungen", label: content.nav.challenges },
    { href: "#angebot", label: content.nav.offering },
    { href: "#ueber-mich", label: content.nav.about },
    { href: "#faq", label: content.nav.faq },
    { href: "#kontakt", label: content.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight">
          Kevin Meier
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a
            href="#kontakt"
            className="hidden rounded-full bg-accent px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-accent-dark sm:block"
          >
            {content.nav.ctaShort}
          </a>
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
