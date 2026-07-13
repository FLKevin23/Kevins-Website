import { SiteContent } from "./types";

export const en: SiteContent = {
  nav: {
    challenges: "Challenges",
    offering: "Services",
    about: "About",
    contact: "Contact",
    ctaShort: "Contact",
  },
  hero: {
    eyebrow: "For small fiduciaries, law firms, and advisors",
    headline: "Your website isn't bringing in new clients. Your processes eat time you don't have.",
    subheadline:
      "You run a small professional-services firm with neither the time nor the team for website, visibility, or automation work. That's exactly where I come in.",
    ctaPrimary: "Get in touch",
    ctaSecondary: "See the challenges",
    proofLine:
      "I work in the operations of a fiduciary firm in Liechtenstein myself — I know these problems firsthand, not just from the outside.",
  },
  challenges: {
    eyebrow: "Sound familiar?",
    headline: "These aren't hypotheticals. They're situations I see again and again.",
    intro:
      "Small professional-services firms rarely have the time or an in-house team for anything digital. Two situations that come up often:",
    scenarios: [
      {
        title: "The website nobody finds",
        situation:
          "A fiduciary firm with eight employees had a website that hadn't been touched in years. No tracking, no Google Business Profile, not a single inquiry through the site — new clients came exclusively through referrals.",
        resolution:
          "After the rebuild: clear positioning, a fast Next.js site, full GA4, Search Console, and Google Business Profile setup — visibility that's actually measurable.",
      },
      {
        title: "The process that costs hours every week",
        situation:
          "An advisory firm manually screened every new client against OFAC, ISG, and UN sanctions lists plus adverse media — several hours per case, every single week.",
        resolution:
          "A self-built tool now automates the screening entirely. Processing time under 60 minutes, runs locally — no data leaves the firm.",
      },
    ],
  },
  offering: {
    eyebrow: "Services",
    headline: "Three building blocks. Right where it's actually stuck.",
    intro:
      "Not an off-the-shelf agency package. We start where the biggest lever for your firm actually is.",
    pricingLabel: "Cost",
    pricingNote:
      "Currently free. I'm building out my first visible references — you only cover what third-party providers actually charge (like hosting or a domain), not my work itself. In exchange, I get to show the result as a reference.",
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
    headline: "Web, visibility, and automation — from one person",
    paragraphs: [
      "I'm Kevin Meier. I work in the operations of a fiduciary firm in Liechtenstein myself, so I know the problems small professional-services firms face firsthand — not advised from the outside, but built and run myself.",
      "Web development, SEO/SEA, AI automation, and compliance processes are part of my day-to-day work. I bring that to you: pragmatic, direct, without agency overhead.",
      "Discretion goes without saying. In the fiduciary industry, confidentiality is the baseline, not the exception — the same applies to working with me.",
    ],
    competencies: "Next.js · SEO/SEA · Claude Code & MCP · Make.com · Python",
  },
  contact: {
    eyebrow: "Contact",
    headline: "Write to me whenever it suits you.",
    body:
      "No sales pitch, no deck. If you have questions about anything above, or working together makes sense for you, reach out — no strings attached.",
    emailLabel: "Email me directly",
    email: "hallo@kevinmeier.li",
    calendlyLabel: "Or grab time directly",
    calendlyNote: "(link coming soon)",
  },
  footer: {
    tagline: "Web · Visibility · AI Automation for professional-services firms in Liechtenstein and Switzerland.",
  },
};
