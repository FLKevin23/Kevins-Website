import { SiteContent } from "./types";

export const en: SiteContent = {
  nav: {
    challenges: "Challenges",
    offering: "Services",
    about: "About",
    faq: "FAQ",
    contact: "Contact",
    ctaShort: "Contact",
  },
  hero: {
    eyebrow: "For small fiduciaries, law firms, and advisors",
    headline: "Nobody comes for a website. Everybody comes because of a question that won't go away.",
    subheadline:
      "Usually it sounds like this: “Why can't anyone find me on Google?” Or: “Why does this one task cost me another hour?” I know these questions — and I like solving them.",
    ctaPrimary: "Get in touch",
    ctaSecondary: "See the challenges",
    proofLine:
      "I work in the operations of a fiduciary firm in Liechtenstein myself — I know these problems firsthand, not just from the outside.",
  },
  challenges: {
    eyebrow: "Sound familiar?",
    headline:
      "Nobody thinks “I should improve my SEO.” Everybody thinks “why isn't the phone ringing?”",
    intro:
      "That's the difference I see: not an abstract marketing problem, but a very concrete one — too few inquiries, too much manual work. Two situations that come up again and again:",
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
        description: "So potential clients find you before they even know your name.",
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
      "You're not talking to an account manager who hands the work off to a team — you're talking directly to the person writing the code and building the tool. No layer in between.",
      "Web development, SEO/SEA, AI automation, and compliance processes are part of my day-to-day work. I bring that to you: pragmatic, direct, without agency overhead. What I like most is building things that solve a real problem — not because it's my job, but because I enjoy it.",
      "Discretion goes without saying. In the fiduciary industry, confidentiality is the baseline, not the exception — the same applies to working with me.",
    ],
    competencies: "Next.js · SEO/SEA · Claude Code & MCP · Make.com · Python",
  },
  faq: {
    eyebrow: "FAQ",
    headline: "What people ask me first",
    items: [
      {
        question: "What does this cost?",
        answer:
          "Nothing for my work right now. I'm building out my first visible references — you only cover what third-party providers actually charge, like hosting or a domain.",
      },
      {
        question: "Why you and not an agency?",
        answer:
          "Because you talk to me, not to an account manager who hands the work to a team. One person knows your situation from start to finish — that's faster and more personal than any agency setup.",
      },
      {
        question: "How discreet is this?",
        answer:
          "Discretion goes without saying — just like in the fiduciary industry itself. Whatever you tell me stays between us, whether or not it turns into a collaboration.",
      },
      {
        question: "How fast does this move?",
        answer:
          "Depends on the topic. A website takes weeks, an automation often just days. In the first conversation, I'll tell you honestly what to expect.",
      },
      {
        question: "What if it turns out not to be a fit?",
        answer:
          "Then say so. There's no contract holding you in, and no pitch I need to push through. What's useful to you decides — not a close.",
      },
    ],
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
