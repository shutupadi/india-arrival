# Roadmap

Status key: ✅ done · 🟡 in progress · ⬜ not started

| Phase | Scope | Status |
| --- | --- | --- |
| 0 | Foundation: architecture, sitemap, design system, data model, docs, tooling, CI | ✅ |
| 1 | Landing page, header/footer, language and currency selectors, purpose selection, entry pages, i18n | ✅ |
| 2 | Destination database and pages, search and filters, hidden gems, travel essentials articles, seasonal guide, first 20 researched destinations | 🟡 3 of 20 guides awaiting review |
| 3 | Safety Centre: solo and women resources, emergency assistance button, embassy directory, offline safety | ⬜ |
| 4 | Itinerary and notes app (guest, IndexedDB), editor, drag and drop, checklists, autosave, PDF/calendar export | ⬜ |
| 5 | Railway guide (incl. 2AC guidance), route comparison, local transport, "What should I pay?", expenses, prices in local + chosen currency | ⬜ |
| 6 | Accounts (Supabase Auth), dashboard, cloud sync, guest-trip migration, sharing | ⬜ |
| 7 | Accommodation discovery, interactive maps (MapLibre), routes, nearby | ⬜ |
| 8 | Medical travel: hospital discovery and profiles, logistics | ⬜ |
| 9 | Education: universities, courses, scholarships, comparison, relocation planner | ⬜ |
| 10 | Business, spirituality and wellness, family visits in depth | ⬜ |
| 11 | AI travel assistant (retrieval over verified content, usage limits) | ⬜ |
| 12 | Admin dashboard, content workflow, translation management, moderation, community | ⬜ |
| 13 | Monetisation: affiliates, sponsored listings, premium, payments | ⬜ |
| 14 | Production readiness: security, a11y and SEO audits, performance, monitoring, deployment | ⬜ |

Essential content-management pieces (sources, verification dates, review dates) arrive early:
Phase 2 stores them in typed content files; Phase 12 moves them into the admin workflow.

## Dependency notes

- Phase 2 content model is reused by Phases 3, 7–10 and the AI assistant.
- Phase 4 guest storage must be designed for Phase 6 migration (stable IDs, updatedAt, tombstones).
- Phase 5 prices reuse the currency layer built in Phase 1.
