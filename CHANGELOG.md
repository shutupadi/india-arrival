# Changelog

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
