# Kevin Meier — Marketing Website

One-page Next.js site (App Router, TypeScript, Tailwind) with a client-side DE/EN language switcher.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `app/` — layout, page, sitemap, robots
- `components/` — one component per section (Header, Hero, Challenges, Offering, About, Contact, Footer)
- `content/de.ts` / `content/en.ts` — all copy, typed against `content/types.ts`. Edit these to change text; no other file contains user-facing strings.
- `lib/LanguageContext.tsx` — language state (persisted to `localStorage`, defaults to browser language)

## Open TODOs before launch

- Replace placeholder email `hallo@kevinmeier.li` in `content/de.ts` / `content/en.ts` with the real business address
- Add the real Calendly link in the same files
- Review the anonymized scenarios in the Challenges section against real numbers you're comfortable sharing publicly
- Register domain and update `metadataBase` in `app/layout.tsx`, plus the URLs in `app/sitemap.ts` and `app/robots.ts`
- Add real photo in `components/About.tsx` (currently a placeholder box)
- Add Impressum / Datenschutz pages before going live (legally required in FL/CH/EU)
- Set `NEXT_PUBLIC_GA_ID` once a GA4 property exists and wire up the analytics script

## Deployment

Configured for Netlify (`netlify.toml`, uses `@netlify/plugin-nextjs`). Connect the GitHub repo to a new Netlify site; build command and publish directory are already set.
