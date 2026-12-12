# Architecture

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 16 App Router, React 19, TypeScript (strict) | Server rendering for SEO, one codebase for UI and API |
| Styling | Tailwind CSS 4 with CSS-variable design tokens | Fast, consistent, dark mode via tokens |
| i18n | next-intl 4 | ICU messages, server components, locale routing |
| Validation | Zod | Shared schemas for API input/output and external data |
| Icons | lucide-react | Consistent, tree-shaken |
| Tests | Vitest (unit), Playwright + axe-core (e2e, a11y, responsive) | |
| Planned | Supabase (Postgres, Auth, Storage, RLS, PostGIS), MapLibre, TipTap, dnd-kit, TanStack Query | Added in the phase that needs them |

A **modular monolith**: one Next.js app, features split into modules with clear boundaries.
External services sit behind provider interfaces (see `src/lib/currency`) so they can be swapped.

## Folder structure

```
src/
  app/
    [locale]/            Every user-facing route, statically generated per locale
      page.tsx           Homepage
      explore/ plan/ essentials/ safety/ trips/ sign-in/
      purpose/[purpose]/ Six purpose entry pages
      about/ editorial-standards/ privacy/ accessibility/
      [...rest]/         Localised 404
    api/                 Route handlers (server only)
    sitemap.ts robots.ts manifest.ts icon.svg
  components/
    layout/              Header, footer, selectors, mobile menu
    home/ essentials/ shared/ ui/
  config/                Brand, currencies, purposes, launch destination list, verified official resources
  content/               Sourced content: schema (Zod), registry (validates at build), destinations/<slug>.ts
  i18n/                  Locales, routing, request config, message loading, coverage
  lib/                   Business logic (currency, preferences, SEO); framework-agnostic where possible
  messages/              <locale>.json message files (English is the source)
  proxy.ts               Locale routing (Next 16 "proxy", formerly middleware)
tests/unit tests/e2e
supabase/migrations      SQL migrations (draft until Phase 6)
```

Business logic in `src/lib` avoids React and Next imports where it can, so it can be reused by
future mobile apps or an API.

## Sitemap

```
/                          Home
/explore                   Explore India  (→ /explore/[state]/[city] in Phase 2)
/hidden-gems               Phase 2
/plan                      Plan your trip (purpose → onboarding in Phase 4)
/purpose/{vacation|medical|education|business|spirituality|family}
/essentials                Travel essentials (→ /essentials/[topic] in Phase 2)
/safety                    Safety Centre (→ /safety/[topic], /safety/embassies in Phase 3)
/transport                 Phase 5 (railways guide, route comparison)
/prices                    Phase 5 "What should I pay?"
/stays                     Phase 7
/medical/hospitals         Phase 8
/education/universities    Phase 9
/trips, /trips/[id]        My Trips (private, noindex)
/sign-in, /account         Phase 6 (noindex)
/admin                     Phase 12 (not localised, noindex)
/about /editorial-standards /privacy /accessibility
```
All public routes exist under every locale prefix (`/de/safety`, `/ar/safety`, ...).

## Internationalisation

- `src/i18n/locales.ts` is the single list of languages (code, Intl tag, native name, direction, script, `humanReviewed`).
  Add a language by adding an entry and `src/messages/<code>.json`.
- English (`en.json`) is the source. Other files contain only translated keys; missing or empty keys fall back to English (`deepMerge`).
- Coverage is computed at build time (`src/i18n/coverage.ts`). The menu shows "Fully translated" only when
  coverage is 100% **and** `humanReviewed` is true; otherwise a percentage or "English for now".
- URLs: English at `/`, others at `/<code>` (`localePrefix: "as-needed"`).
- We **suggest** the browser language with a banner rather than redirecting. An explicit choice sets the
  `ia_locale` cookie; `src/proxy.ts` honours it on unprefixed URLs. next-intl's own cookie is disabled.
- Switching language keeps the current path, query string and hash; client state in localStorage
  (currency, later guest trips) is untouched.
- `<html lang dir data-script>` follows the locale. Fonts: Inter + Fraunces (Latin), Noto Sans for Devanagari,
  Bengali, Arabic and Thai (not preloaded), system CJK/Hangul fonts.
- SEO: languages that aren't complete are `noindex` and excluded from hreflang and the sitemap, so search engines
  never see thin, mostly-English duplicates.
- Formatting uses `Intl` with the locale's tag; the app time zone is Asia/Kolkata.

## Currency

`src/lib/currency`: pure conversion/formatting (`convert.ts`), provider interface (`types.ts`), providers
(`open-er-api`, `fixture`), and a server-only resolver (`index.ts`) that falls back to the fixture on failure.
`GET /api/exchange-rates` serves a cached USD-based table (6 h). Fixture data is always flagged `isFixture`
and the UI shows a warning. The preferred currency lives in localStorage (`ia:currency`) with a cookie mirror for future server rendering.

## Rendering and performance

All pages are statically generated per locale (`generateStaticParams` + `setRequestLocale`). Client components
are limited to interactive parts (selectors, menu, filter, converter). No images are shipped yet; the hero is an inline SVG.

## Security

Security headers in `next.config.ts` (nosniff, frame DENY, referrer policy, permissions policy). No secrets in the
client; server-only modules import `server-only`. Planned: CSP with nonces (Phase 14), rate limiting on API routes
that call paid services, Supabase RLS for all user data.

## Core user flows

1. **First visit:** land on `/` → understand purpose in the hero → pick a purpose or "Plan my visit" → purpose page with
   official resources and next steps. If the browser prefers a translated language, a banner offers it.
2. **Change language/currency:** globe menu or currency menu from any page → page re-renders in place; choice remembered.
3. **Emergency:** footer "dial 112" link or Safety in the nav → numbers with tap-to-call and sources (Phase 3 adds a persistent emergency button).
4. **Plan (Phase 4):** purpose → optional questions with progress and skip → generated or blank itinerary → edit offline; sign up later to sync.

## Coding standards

- TypeScript strict; no `any`. Validate all external input with Zod.
- Every user-visible string goes through messages. No hard-coded UI text in components.
- Every factual record has a source and a last-verified date; no unsourced travel facts in code or content.
- Components: server by default; `"use client"` only where interaction needs it.
- Accessibility: semantic HTML, labelled controls, visible focus, 44px touch targets, `rtl:` variants for directional icons, logical CSS properties (`ms-`, `me-`, `start-`, `end-`).
- Every visible button does something; every feature handles loading, empty, success and error states.
- Tests: unit for business logic; e2e for user-visible behaviour. Keep docs in sync with code.
