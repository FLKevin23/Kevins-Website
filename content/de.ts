import { SiteContent } from "./types";

export const de: SiteContent = {
  nav: {
    challenges: "Herausforderungen",
    offering: "Angebot",
    about: "Über mich",
    contact: "Kontakt",
    ctaShort: "Kontakt",
  },
  hero: {
    eyebrow: "Für kleine Treuhandfirmen, Kanzleien und Berater",
    headline:
      "Deine Website bringt keine neuen Mandate. Deine Prozesse fressen Zeit, die du nicht hast.",
    subheadline:
      "Du führst eine kleine Professional-Services-Firma und hast weder Zeit noch ein Team für Website, Sichtbarkeit oder Automatisierung. Genau da setze ich an.",
    ctaPrimary: "Kontakt aufnehmen",
    ctaSecondary: "Herausforderungen ansehen",
    proofLine:
      "Ich arbeite selbst operativ in einer Treuhandfirma in Liechtenstein — ich kenne diese Probleme aus erster Hand, nicht nur von außen.",
  },
  challenges: {
    eyebrow: "Kommt dir bekannt vor?",
    headline: "Das sind keine Hypothesen. Das sind Situationen, die ich immer wieder sehe.",
    intro:
      "Kleine Professional-Services-Firmen haben selten Zeit oder ein eigenes Team für Digitales. Zwei Situationen, die typisch sind:",
    scenarios: [
      {
        title: "Die Website, die niemand findet",
        situation:
          "Eine Treuhandfirma mit acht Mitarbeitenden hatte eine Website, die seit Jahren nicht angefasst wurde. Kein Tracking, kein Google Business Profile, keine einzige Anfrage über die Website — neue Mandate kamen ausschließlich über Empfehlungen.",
        resolution:
          "Nach dem Rebuild: klare Positionierung, schnelle Next.js-Website, vollständiges GA4-, Search-Console- und Google-Business-Profile-Setup — Sichtbarkeit, die sich messen lässt.",
      },
      {
        title: "Der Prozess, der jede Woche Stunden kostet",
        situation:
          "Ein Beratungsunternehmen screente jeden neuen Mandanten manuell gegen OFAC-, ISG- und UN-Sanktionslisten plus Adverse Media — mehrere Stunden pro Fall, jede Woche aufs Neue.",
        resolution:
          "Ein selbst entwickeltes Tool automatisiert das Screening vollständig. Bearbeitungszeit unter 60 Minuten, läuft lokal — keine Daten verlassen die Firma.",
      },
    ],
  },
  offering: {
    eyebrow: "Angebot",
    headline: "Drei Bausteine. Genau dort, wo's bei dir klemmt.",
    intro:
      "Kein Agentur-Paket von der Stange. Wir fangen dort an, wo der größte Hebel für deine Firma liegt.",
    pricingLabel: "Kosten",
    pricingNote:
      "Aktuell kostenlos. Ich baue gerade meine ersten sichtbaren Referenzen auf — du zahlst nur, was Drittanbieter tatsächlich kosten (z. B. Hosting oder eine Domain), nicht für meine Arbeit. Im Gegenzug darf ich das Ergebnis als Referenz zeigen.",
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
    headline: "Web, Sichtbarkeit und Automatisierung — aus einer Hand",
    paragraphs: [
      "Ich bin Kevin Meier. Ich arbeite selbst operativ in einer Treuhandfirma in Liechtenstein und kenne die Probleme kleiner Professional-Services-Firmen aus erster Hand — nicht nur von außen beraten, sondern selbst umgesetzt.",
      "Webentwicklung, SEO/SEA, KI-Automatisierung und Compliance-Prozesse gehören zu meinem Tagesgeschäft. Das setze ich für dich um: pragmatisch, direkt, ohne Agentur-Overhead.",
      "Diskretion ist für mich selbstverständlich. In der Treuhandbranche ist Vertraulichkeit die Grundvoraussetzung, nicht die Ausnahme — das gilt genauso für die Zusammenarbeit mit dir.",
    ],
    competencies: "Next.js · SEO/SEA · Claude Code & MCP · Make.com · Python",
  },
  contact: {
    eyebrow: "Kontakt",
    headline: "Schreib mir, wenn's passt.",
    body:
      "Kein Verkaufsgespräch, kein Pitch-Deck. Wenn du Fragen zu einem der Themen oben hast oder eine Zusammenarbeit für dich Sinn ergibt, melde dich — unverbindlich.",
    emailLabel: "Schreib mir direkt",
    email: "hallo@kevinmeier.li",
    calendlyLabel: "Oder direkt einen Termin finden",
    calendlyNote: "(Link folgt)",
  },
  footer: {
    tagline:
      "Web · Sichtbarkeit · KI-Automatisierung für Professional-Services-Firmen in Liechtenstein und der Schweiz.",
  },
};
