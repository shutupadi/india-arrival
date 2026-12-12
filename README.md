# India Arrival

A digital companion for international visitors to India: plan, discover and travel with confidence.
"India Arrival" is a working name; branding is configured in `src/config/brand.ts` and `.env`.

## Quick start

Requires Node.js 20.9+ (22 recommended).

```bash
npm install
cp .env.example .env.local   # optional; nothing is required for local development
npm run dev                  # http://localhost:3000
```

No paid services or API keys are needed. Exchange rates come from a free keyless API and
fall back to clearly labelled sample rates when offline (`EXCHANGE_RATE_PROVIDER=fixture`).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types and run TypeScript |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | End-to-end, accessibility and responsive tests (Playwright; builds must exist: run `npm run build` first) |

Playwright uses its own Chromium (`npx playwright install chromium`). To use an installed
Google Chrome instead: `PLAYWRIGHT_CHROME_CHANNEL=chrome npm run test:e2e`.

## Documentation

- [PROJECT_VISION.md](PROJECT_VISION.md): what we're building and why
- [ARCHITECTURE.md](ARCHITECTURE.md): stack, folder structure, sitemap, i18n, user flows, coding standards
- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md): colours, type, spacing, components
- [DATABASE.md](DATABASE.md): data model and migration plan
- [API_DOCUMENTATION.md](API_DOCUMENTATION.md): internal API and external integrations
- [ROADMAP.md](ROADMAP.md): phases 0–14
- [DEVELOPMENT_STATUS.md](DEVELOPMENT_STATUS.md): **read first when resuming work**
- [CHANGELOG.md](CHANGELOG.md)
