import { SiteContent } from "./types";

export const de: SiteContent = {
  nav: {
    caseStudy: "Case Study",
    offering: "Angebot",
    about: "Über mich",
    contact: "Kontakt",
    ctaShort: "Reden wir",
  },
  hero: {
    eyebrow: "Web · Sichtbarkeit · KI-Automatisierung",
    headline:
      "Ich baue die digitale Infrastruktur, die kleine Kanzleien und Treuhandfirmen brauchen, um wie die Großen zu wirken.",
    subheadline:
      "Website, Sichtbarkeit und KI-Automatisierung aus einer Hand — von jemandem, der das operative Geschäft einer Treuhandfirma selbst führt, nicht nur darüber berät.",
    ctaPrimary: "Werde mein nächstes Projekt",
    ctaSecondary: "Case Study ansehen",
    proofLine: "Lebender Beweis: Lumen Advisory — gebaut und betrieben von mir.",
  },
  caseStudy: {
    eyebrow: "Kein Portfolio-Stück",
    headline: "Lumen Advisory ist die Firma, in der ich jeden Tag arbeite.",
    intro:
      "Keine Case Study aus der Theorie. Die Website und das Compliance-Tool unten laufen produktiv, jeden Tag, in einer echten Treuhandfirma in Liechtenstein.",
    website: {
      title: "Website & Sichtbarkeit",
      before:
        "Vorher: keine strukturierte Online-Präsenz, kein Tracking, kein Google Business Profile.",
      after: [
        "Next.js-Website mit starken Lighthouse-Werten (TODO: exakten Score einsetzen)",
        "Google Search Console, GA4 und Google Business Profile vollständig eingerichtet",
        "Von Grund auf selbst gebaut und betrieben — Next.js, GitHub, Netlify",
      ],
    },
    compliance: {
      title: "Compliance-Automatisierung",
      before:
        "Vorher: manuelles OFAC-/ISG-/UN-Sanktionsscreening und Adverse-Media-Recherche kostete mehrere Stunden pro Fall.",
      after: [
        "Selbst entwickeltes Python-Tool screent automatisiert gegen OFAC, ISG, UN und Adverse Media",
        "Bearbeitungszeit auf unter 60 Minuten reduziert",
        "Läuft vollständig lokal — keine Daten verlassen die Firma",
      ],
    },
  },
  offering: {
    eyebrow: "Angebot",
    headline: "Drei Bausteine. Einzeln oder zusammen.",
    intro:
      "Kein Agentur-Paket von der Stange. Wir fangen dort an, wo der größte Hebel für deine Firma liegt.",
    packages: [
      {
        title: "Web-Präsenz-Aufbau",
        description:
          "Eine Website, die Vertrauen schafft, bevor das erste Gespräch stattfindet.",
        bullets: [
          "Next.js-Website, schnell und sauber gebaut",
          "Klare Struktur statt Textwüste",
          "Google Search Console, GA4, Google Business Profile Setup",
          "Gehostet und wartbar über GitHub und Netlify",
        ],
      },
      {
        title: "Sichtbarkeit & Content",
        description: "Gefunden werden, wenn es zählt — organisch und bezahlt.",
        bullets: [
          "SEO-Grundlagen, technisch und inhaltlich",
          "SEA-Kampagnen-Setup",
          "Bilingualer LinkedIn-Content (DE/EN), B2B-fokussiert",
          "Laufende Optimierung statt Einmal-Projekt",
        ],
      },
      {
        title: "KI & Automatisierung",
        description: "Prozesse, die heute Stunden kosten, in Minuten erledigen.",
        bullets: [
          "Individuelle Automatisierungen mit Claude Code, MCP und Make.com",
          "Compliance- und Screening-Tools nach Bedarf",
          "Lokale, datenschutzkonforme Lösungen, wo es nötig ist",
          "Aufbauend auf echter operativer Erfahrung, nicht nur Theorie",
        ],
      },
    ],
  },
  about: {
    eyebrow: "Über mich",
    headline: "Gelernter Maurer. Baut heute anders — hält trotzdem.",
    paragraphs: [
      "Ich habe als Maurer gelernt, bevor ich in die digitale Seite von Professional Services gewechselt bin. Heute führe ich das operative Geschäft von Lumen Advisory — Compliance, IT, Webentwicklung, Marketing und Business Development liegen bei mir.",
      "Nebenbei laufe ich Ultramarathons. Das hat mit Webdesign erstmal nichts zu tun. Aber es sagt einiges darüber, wie ich arbeite: diszipliniert, planvoll, bis zum Ende.",
    ],
    fact: "110 km, 5'700 Höhenmeter — IATF Innsbruck.",
  },
  contact: {
    eyebrow: "Kontakt",
    headline: "Werde mein nächstes Case Study.",
    body:
      "So habe ich bei Lumen Advisory angefangen: nicht mit einem Verkaufsgespräch, sondern mit echtem Mehrwert, unverbindlich. Wenn du eine kleine Professional-Services-Firma in Liechtenstein oder der Schweiz führst, schreib mir — wir schauen uns gemeinsam an, wo der größte Hebel liegt. Keine Verpflichtung, kein Pitch-Deck.",
    emailLabel: "Schreib mir direkt",
    email: "hallo@kevinmeier.li",
    calendlyLabel: "Oder direkt einen Termin finden",
    calendlyNote: "(Link folgt)",
  },
  footer: {
    tagline: "Web · Sichtbarkeit · KI-Automatisierung — für Firmen, die anpacken statt abwarten.",
  },
};
