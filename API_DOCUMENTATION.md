# API and integrations

## Internal API

### `GET /api/exchange-rates`
Returns a USD-based rate table. Cached for 6 hours (CDN `s-maxage=21600`, `stale-while-revalidate=86400`).

```json
{ "base": "USD", "rates": { "INR": 85, "EUR": 0.9 }, "updatedAt": "ISO-8601",
  "providerId": "open-er-api" | "fixture", "providerName": "…", "attributionUrl": "…", "isFixture": false }
```
Clients must show `updatedAt`, the provider, attribution when present, and a warning when `isFixture` is true.

## Integration register

Every integration sits behind an interface in `src/lib/<domain>` and has a free development alternative.

| Integration | Status | Provider | Credentials | Cost | Limits and caching | Failure handling | Dev alternative | Terms |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Currency exchange | **Implemented** | ExchangeRate-API open access (`open.er-api.com`) | None | Free | Updates daily; we cache 6 h server-side | Falls back to labelled fixture | `EXCHANGE_RATE_PROVIDER=fixture` | Attribution link required (shown in UI); swap to a keyed plan or ECB-based source if volume grows |
| Maps and geocoding | Planned (Phase 7) | MapLibre GL + licensed tiles (e.g. MapTiler or Stadia), or Mapbox | Tile API key | Free tiers, then usage-based | Cache tiles via CDN; geocode results stored | Static list + "Open in Maps" links | OSM demo tiles for local dev only | OSM attribution; no bulk geocoding on free tiers |
| Route planning | Planned (Phase 5/7) | OpenRouteService or Mapbox Directions | API key | Free tier | Cache common city pairs | Show researched estimates only | Fixtures | Rate limits per key |
| Weather | Planned (Phase 2) | Open-Meteo | None | Free (non-commercial) / paid commercial | Cache 1 h | Hide widget | Fixtures | Commercial use needs a plan |
| Flights | Planned (Phase 13) | Affiliate partner deep links | Partner ID | Commission-based | n/a | Plain links | Links | Disclose affiliate relationship |
| Accommodation | Planned (Phase 7/13) | Authorised affiliate partners | Partner ID | Commission-based | Cache listings per terms | Official links only | Fixtures | Never fabricate availability or ratings |
| Railways | Planned (Phase 5) | Official IRCTC links; authorised data providers only | Depends on provider | Unknown | Never cache live availability as fact | Link to official booking | Static guide | No scraping of restricted sites |
| Translation | Planned (Phase 12) | Human translators + optional machine draft (DeepL / Google) | API key | Paid per character | Drafts stored for review | English fallback | Manual | Safety and medical text needs human review |
| AI assistant | Planned (Phase 11) | Anthropic Claude API | API key (server only) | Usage-based | Per-user quotas, response caching | Core site works without AI | Disabled | Retrieval from verified content only |
| Email | Planned (Phase 6) | Supabase Auth emails, then Resend/Postmark | API key | Free tier | n/a | Retry queue | Supabase local inbucket | |
| Payments | Planned (Phase 13) | Stripe / Razorpay | API keys | % per transaction | n/a | n/a | Test mode | PCI handled by provider |
| Analytics | Planned (Phase 14) | Plausible or self-hosted Umami | Site ID | Low | n/a | n/a | Disabled | Privacy-friendly, no cookies |
| Auth, database, storage | Planned (Phase 6) | Supabase | URL + anon key; service role server-only | Free tier, then ~$25/month Pro | n/a | n/a | Supabase CLI local stack | |

No paid integration will be enabled without explicit approval.
