# Development status

_Last updated: 2026-12-12 · Phases 0 and 1 complete_

Read this first when resuming work. Then ROADMAP.md, ARCHITECTURE.md and the master spec (the original product brief).

## Current state

| Area | State |
| --- | --- |
| Tooling | Next.js 16.5, React 19.3, TS 5, Tailwind 4, next-intl 4.17, Vitest 5, Playwright 1.66, ESLint, Prettier, GitHub Actions CI |
| Routing | `/` English, `/<code>` 19 other languages; `src/proxy.ts` honours explicit language choice (`ia_locale` cookie) |
| Pages | Home, Explore, Plan, Essentials, Safety, 6 purpose pages, My Trips (placeholder), Sign In (placeholder), About, Editorial standards, Privacy, Accessibility, localised 404 |
| i18n | English complete. Draft, unreviewed UI translations (~17% of keys: nav, header, footer, hero, purposes) for hi, es, fr, de, ar. Others fall back to English. |
| Currency | Selector + converter; live provider ExchangeRate-API open access with fixture fallback |
| Data | No database yet. Draft SQL in `supabase/migrations/0001_foundation.sql` (not applied) |
| Language chooser | Globe icon opens a grid dialog of the 20 languages with a save-preference checkbox. Decided by Aditya: keep the 20 international languages (no Indian regional set); no first-visit popup. |
| Tests | 18 unit, 32 e2e (incl. axe on 5 pages, overflow at 7 widths, mobile menu) all passing |

### Implemented vs fixtures vs awaiting credentials

- **Implemented:** everything listed above.
- **Development fixtures:** `src/lib/currency/providers/fixture.ts` (sample rates, always labelled in UI).
- **Awaiting credentials / later phases:** Supabase, maps, weather, affiliates, AI. No paid service is enabled.

### Verified facts in the product (re-check by the date shown)

All in `src/config/official-resources.ts`, verified 2026-12-12: 112 emergency number (MHA ERSS page),
tourist helpline 1800-11-1363 and short code 1363 (Ministry of Tourism press release, 5 Feb 2026),
official e-Visa site, consulate advisory on fake e-Visa sites, Ministry of Tourism, Study in India portal.
Destination names and their states are listed without any other travel facts.

## Known limitations

- No photography yet: the hero uses an original SVG illustration. Licensed photos need sourcing.
- Homepage hidden-gems and seasonal sections are deferred to Phase 2 (no researched content yet).
- Draft translations have not been reviewed by native speakers; remaining 14 languages show English.
- Dark mode follows the OS only (no manual toggle).
- No PWA offline caching yet (manifest only).
- Core Web Vitals not yet measured on real devices / a deployed URL.
- `open.er-api.com` could not be reached from the build sandbox, so the live provider is untested end to end;
  the fixture fallback is tested.

## Next steps (Phase 2: destination discovery)

1. Content model for destinations/attractions/hidden gems as typed, sourced records (Zod schemas) with verification metadata.
2. `/explore/[state]/[city]` server-rendered pages with breadcrumbs, JSON-LD and "Add to trip" (stores to a local queue until Phase 4).
3. Filters (state, season, interests, budget, duration, accessibility).
4. Research and write sourced content for the 20 launch destinations, starting with Delhi, Agra, Jaipur.
5. Essentials articles (`/essentials/[topic]`) with official links and review dates.
6. Licensed photography pipeline (`next/image`, credits, alt text).
