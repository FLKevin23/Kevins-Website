export type SiteContent = {
  nav: {
    caseStudy: string;
    offering: string;
    about: string;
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
  caseStudy: {
    eyebrow: string;
    headline: string;
    intro: string;
    website: {
      title: string;
      before: string;
      after: string[];
    };
    compliance: {
      title: string;
      before: string;
      after: string[];
    };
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
  };
  about: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    fact: string;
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
