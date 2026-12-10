export type SiteContent = {
  nav: {
    challenges: string;
    offering: string;
    about: string;
    faq: string;
    contact: string;
    ctaShort: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    proofLine: string;
  };
  challenges: {
    eyebrow: string;
    headline: string;
    intro: string;
    scenarios: {
      title: string;
      situation: string;
      resolution: string;
    }[];
  };
  offering: {
    eyebrow: string;
    headline: string;
    intro: string;
    packages: {
      title: string;
      description: string;
      bullets: string[];
    }[];
    pricingLabel: string;
    pricingNote: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    competencies: string;
  };
  faq: {
    eyebrow: string;
    headline: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  contact: {
    eyebrow: string;
    headline: string;
    body: string;
    emailLabel: string;
    email: string;
    calendlyLabel: string;
    calendlyNote: string;
  };
  footer: {
    tagline: string;
  };
};
