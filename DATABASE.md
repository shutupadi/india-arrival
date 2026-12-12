# Database

PostgreSQL on Supabase (from Phase 6), with PostGIS for geography. Until then content lives in typed
config files (`src/config`) and guest data in the browser. `supabase/migrations/0001_foundation.sql` is a
**draft** of the foundation schema; it has not been applied to any database.

## Conventions

- `uuid` primary keys (`gen_random_uuid()`), `created_at`/`updated_at timestamptz` on every table.
- Money: `amount_minor bigint` + `currency char(3)` (paise for INR). Ranges use `min_minor`/`max_minor`.
- Times: `timestamptz` for instants; `date` + `time` + IANA `time_zone` for local trip times.
- Translations: base row holds English; `<table>_translations(row_id, locale, field values, status, reviewed_by)`.
- Factual content shares a workflow: `status content_status` (draft, under_review, published, archived),
  `verified_at`, `next_review_at`, and links to `content_sources`. Versions in `content_versions` (JSON snapshot).
- Foreign keys use `on delete restrict` for reference data and `cascade` only for owned children (trip → days → activities).
- Row-level security on every table holding user data; reference content is public-read for `published` rows.
- Concurrency: `version int` on trips and children for optimistic locking; guest sync uses client UUIDs + `updated_at` + soft deletes (`deleted_at`).

## Entity groups

| Group | Tables |
| --- | --- |
| Reference | languages, currencies, exchange_rates, countries, states, cities |
| Content | destinations, attractions, destination_categories, experience_categories, hidden_gems, articles, faqs |
| Services | accommodations, hospitals, medical_specialities, hospital_specialities, universities, courses, scholarships |
| Transport and prices | transport_providers, transport_routes, price_estimates (kind: official / live / researched / community) |
| Safety | safety_resources, emergency_contacts, embassies |
| Users | profiles, user_preferences, saved_items, notifications |
| Trips | trips, trip_members, trip_days, trip_activities, trip_notes, checklists, checklist_items, expenses, expense_splits, shared_links |
| Community | reviews, reports |
| Governance | content_sources, content_source_links, content_versions, translations status, audit_logs |
| Monetisation | affiliate_partners, sponsored_listings |

## Key relationships

```
countries 1─* states 1─* cities 1─* destinations 1─* attractions
cities 1─* hospitals / universities / accommodations     (all with geography(Point))
profiles 1─* trips 1─* trip_days 1─* trip_activities ─? attractions
trips 1─* trip_members *─1 profiles        (role: owner | editor | viewer)
trips 1─* expenses 1─* expense_splits *─1 trip_members
any factual row *─* content_sources via content_source_links(entity_type, entity_id)
```

## Row-level security (summary)

- `profiles`, `user_preferences`, `saved_items`, `notifications`: owner only.
- `trips` and children: visible to `trip_members` of that trip; writes need owner/editor role.
- `shared_links`: read-only access through a server route that checks an unguessable token and `revoked_at is null`.
- Content tables: public read where `status = 'published'`; writes only via service role / admin roles.
- `audit_logs`: insert-only from server; readable by super administrators.

## Roles

super_admin, admin, content_editor, translator, moderator, researcher, traveller, guest (unauthenticated).
Stored in `profiles.role`; enforced in RLS policies and server checks.

## Backups

Supabase daily backups + point-in-time recovery on the paid tier before launch (Phase 14 requires a restore test).
