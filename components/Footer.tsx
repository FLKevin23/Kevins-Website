"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Footer() {
  const { content } = useLanguage();

  return (
    <footer className="border-t border-foreground/10 bg-background text-muted">
      <div className="mx-auto flex max-w-content flex-col gap-2 px-6 py-8 text-sm md:flex-row md:items-center md:justify-between">
        <span>&copy; {new Date().getFullYear()} Kevin Meier</span>
        <span>{content.footer.tagline}</span>
      </div>
    </footer>
  );
}
