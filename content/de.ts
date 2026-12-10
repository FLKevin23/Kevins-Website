import { SiteContent } from "./types";

export const de: SiteContent = {
  nav: {
    challenges: "Herausforderungen",
    offering: "Angebot",
    about: "Über mich",
    faq: "Fragen",
    contact: "Kontakt",
    ctaShort: "Kontakt",
  },
  hero: {
    eyebrow: "Für kleine Treuhandfirmen, Kanzleien und Berater",
    headline:
      "Niemand kommt wegen einer Website. Alle kommen wegen einer Frage, die sie nicht mehr loslässt.",
    subheadline:
      "Meistens klingt sie so: „Warum findet mich auf Google niemand?“ Oder: „Warum kostet mich diese eine Aufgabe schon wieder eine Stunde?“ Ich kenne diese Fragen — und ich löse sie gern.",
    ctaPrimary: "Kontakt aufnehmen",
    ctaSecondary: "Herausforderungen ansehen",
    proofLine:
      "Ich arbeite selbst operativ in einer Treuhandfirma in Liechtenstein — ich kenne diese Probleme aus erster Hand, nicht nur von außen.",
  },
  challenges: {
    eyebrow: "Kommt dir bekannt vor?",
    headline:
      "Niemand denkt „ich sollte mein SEO verbessern“. Alle denken „warum ruft schon wieder niemand an?“",
    intro:
      "Das ist der Unterschied, den ich sehe: kein abstraktes Marketing-Problem, sondern ein ganz konkretes — zu wenig Anfragen, zu viel manuelle Arbeit. Zwei Situationen, die mir immer wieder begegnen:",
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
        description:
          "Damit potenzielle Mandanten dich finden, bevor sie deinen Namen überhaupt kennen.",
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
      "Du sprichst dabei nicht mit einem Account Manager, der die Arbeit an ein Team weiterreicht, sondern direkt mit der Person, die den Code schreibt und das Tool baut. Keine Schicht dazwischen.",
      "Webentwicklung, SEO/SEA, KI-Automatisierung und Compliance-Prozesse gehören zu meinem Tagesgeschäft. Das setze ich für dich um: pragmatisch, direkt, ohne Agentur-Overhead. Am liebsten baue ich Dinge, die ein konkretes Problem lösen — nicht, weil es mein Job ist, sondern weil es mir Spaß macht.",
      "Diskretion ist für mich selbstverständlich. In der Treuhandbranche ist Vertraulichkeit die Grundvoraussetzung, nicht die Ausnahme — das gilt genauso für die Zusammenarbeit mit dir.",
    ],
    competencies: "Next.js · SEO/SEA · Claude Code & MCP · Make.com · Python",
  },
  faq: {
    eyebrow: "Fragen",
    headline: "Was andere mich als Erstes fragen",
    items: [
      {
        question: "Was kostet das?",
        answer:
          "Aktuell nichts für meine Arbeit. Ich baue gerade meine ersten sichtbaren Referenzen auf — du übernimmst nur, was Drittanbieter tatsächlich verlangen, zum Beispiel Hosting oder eine Domain.",
      },
      {
        question: "Warum du und nicht eine Agentur?",
        answer:
          "Weil du mit mir sprichst, nicht mit einem Account Manager, der die Arbeit an ein Team weiterreicht. Eine Person kennt dein Anliegen von Anfang bis Ende — das ist schneller und persönlicher als jedes Agentur-Setup.",
      },
      {
        question: "Wie diskret läuft das ab?",
        answer:
          "Diskretion ist für mich selbstverständlich — genau wie in der Treuhandbranche selbst. Was du mir schreibst, bleibt zwischen uns, unabhängig davon, ob daraus eine Zusammenarbeit wird.",
      },
      {
        question: "Wie schnell geht das?",
        answer:
          "Das hängt vom Thema ab. Eine Website braucht Wochen, eine Automatisierung oft nur Tage. Im ersten Gespräch sage ich dir ehrlich, womit du rechnen kannst.",
      },
      {
        question: "Was, wenn es am Ende doch nicht passt?",
        answer:
          "Dann sag es. Es gibt keinen Vertrag, der dich hält, und keinen Pitch, den ich durchziehen muss. Der Nutzen für dich entscheidet, nicht ein Abschluss.",
      },
    ],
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
