import { SiteContent } from "./types";

export const en: SiteContent = {
  nav: {
    caseStudy: "Case Study",
    offering: "Services",
    about: "About",
    contact: "Contact",
    ctaShort: "Let's talk",
  },
  hero: {
    eyebrow: "Web · Visibility · AI Automation",
    headline:
      "I build the digital infrastructure small law firms and fiduciaries need to look and operate like the big players.",
    subheadline:
      "Website, visibility, and AI automation from one person — someone who runs the operations of a fiduciary firm himself, not just advises one.",
    ctaPrimary: "Become my next project",
    ctaSecondary: "See the case study",
    proofLine: "Living proof: Lumen Advisory — built and run by me.",
  },
  caseStudy: {
    eyebrow: "Not a portfolio piece",
    headline: "Lumen Advisory is the firm I work in every day.",
    intro:
      "Not a theoretical case study. The website and compliance tool below run in production, every day, inside a real fiduciary firm in Liechtenstein.",
    website: {
      title: "Website & Visibility",
      before:
        "Before: no structured online presence, no tracking, no Google Business Profile.",
      after: [
        "Next.js website with strong Lighthouse scores (TODO: insert exact score)",
        "Google Search Console, GA4, and Google Business Profile fully set up",
        "Built and run from the ground up — Next.js, GitHub, Netlify",
      ],
    },
    compliance: {
      title: "Compliance Automation",
      before:
        "Before: manual OFAC/ISG/UN sanctions screening and adverse media research took several hours per case.",
      after: [
        "Self-built Python tool automates screening against OFAC, ISG, UN, and adverse media",
        "Processing time reduced to under 60 minutes",
        "Runs entirely locally — no data leaves the firm",
      ],
    },
  },
  offering: {
    eyebrow: "Services",
    headline: "Three building blocks. Separately or together.",
    intro:
      "Not an off-the-shelf agency package. We start where the biggest lever for your firm actually is.",
    packages: [
      {
        title: "Web Presence Build",
        description: "A website that builds trust before the first conversation happens.",
        bullets: [
          "Next.js website, built fast and clean",
          "Clear structure instead of walls of text",
          "Google Search Console, GA4, Google Business Profile setup",
          "Hosted and maintainable via GitHub and Netlify",
        ],
      },
      {
        title: "Visibility & Content",
        description: "Get found when it matters — organic and paid.",
        bullets: [
          "SEO fundamentals, technical and content-side",
          "SEA campaign setup",
          "Bilingual (DE/EN) LinkedIn content, B2B-focused",
          "Ongoing optimization, not a one-off project",
        ],
      },
      {
        title: "AI & Automation",
        description: "Processes that cost hours today, done in minutes.",
        bullets: [
          "Custom automations with Claude Code, MCP, and Make.com",
          "Compliance and screening tools built to fit",
          "Local, privacy-compliant solutions where needed",
          "Built on real operational experience, not just theory",
        ],
      },
    ],
  },
  about: {
    eyebrow: "About",
    headline: "Trained mason. Builds differently now — still holds.",
    paragraphs: [
      "I trained as a mason before moving into the digital side of professional services. Today I run the operations of Lumen Advisory — compliance, IT, web development, marketing, and business development are mine to own.",
      "On the side, I run ultramarathons. That has nothing to do with web design. But it says a lot about how I work: disciplined, deliberate, all the way to the end.",
    ],
    fact: "110 km, 5,700m of elevation — IATF Innsbruck.",
  },
  contact: {
    eyebrow: "Contact",
    headline: "Become my next case study.",
    body:
      "That's how I started at Lumen Advisory: not with a sales pitch, but with real value, no strings attached. If you run a small professional-services firm in Liechtenstein or Switzerland, reach out — we'll look together at where the biggest lever is. No commitment, no pitch deck.",
    emailLabel: "Email me directly",
    email: "hallo@kevinmeier.li",
    calendlyLabel: "Or grab time directly",
    calendlyNote: "(link coming soon)",
  },
  footer: {
    tagline: "Web · Visibility · AI Automation — for firms that build instead of wait.",
  },
};
