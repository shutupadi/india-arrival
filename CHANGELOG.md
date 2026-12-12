# Changelog

## 0.2.0 · 2026-12-12 · Phase 2 (part 1: first three guides)

### Added
- Sourced content model (`src/content/schema.ts`): every fact carries source IDs; sources record publisher, official/editorial and access date; records have status, last-verified and next-review dates. Build fails on unknown sources or regions.
- Researched guides for Delhi, Agra and Jaipur (status: under review, shown with a draft notice and `noindex` until published).
- Destination page `/explore/[slug]`: overview, getting there, places to visit with official hours and ticket prices (₹ plus approximate conversion in the visitor's currency), time-bound notices (e.g. Delhi Biennale ticketing until 21 March 2027), tips, numbered footnotes, sources list, at-a-glance box, nearby destinations, JSON-LD and breadcrumbs.
- Photo slots with required credit and licence (`public/media/destinations/`); a placeholder shows until photos are supplied.
- "Save for my trip" on destinations and attractions, stored on the device and listed in My Trips.
- Explore filters: interest, travel month, guides only. Homepage destination cards link to available guides.

## 0.1.1 · 2026-12-12

### Changed
- Language selector is now a grid dialog opened from the globe icon on every page: native names, each language's name in the current interface language, translation status, and a "Save my language preference for future visits" checkbox (ticked by default; unticking clears any saved preference).
- First-time visitors still get only the suggestion bar, not a popup (decision by Aditya).

## 0.1.0 · 2026-12-12 · Phases 0 and 1

### Added
- Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4 + next-intl 4 project.
- 20 languages with locale routing (`/` English, `/<code>` others), RTL for Arabic and Persian,
  English fallback per key, computed translation coverage shown in the language menu.
  Draft (unreviewed) UI translations for Hindi, Spanish, French, German and Arabic.
- Browser-language suggestion banner instead of forced redirects; explicit choices remembered.
- Currency selector (26 currencies, remembered per browser) and currency converter with an
  exchange-rate integration layer (ExchangeRate-API open access + labelled development fixture).
- Homepage, Explore (destination filter), Plan, Travel Essentials, Safety Centre (verified
  emergency numbers with sources), six purpose entry pages, My Trips and Sign In placeholders,
  About, Editorial standards, Privacy and Accessibility pages, localised 404.
- SEO: canonical + hreflang, noindex for languages not yet fully translated, sitemap, robots, web manifest.
- Security headers, reduced-motion and dark-mode support.
- Vitest unit tests and Playwright e2e, axe accessibility and 7-viewport overflow tests; GitHub Actions CI.
- Project documentation set.
