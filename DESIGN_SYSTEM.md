# Design system

Premium, calm and international with a subtle Indian identity (the arched-window logo mark and the chhatri
illustration), not flag colours. Tokens live in `src/app/globals.css` and are exposed as Tailwind utilities.

## Colour tokens

| Token (Tailwind) | Light | Dark | Use |
| --- | --- | --- | --- |
| `bg` | #FAF9F6 | #101714 | Page background |
| `bg-subtle` | #F0F3EF | #16201C | Alternating sections, chips |
| `surface` | #FFFFFF | #1A2520 | Cards, menus, inputs |
| `text` | #18251F | #E8EEEA | Primary text |
| `muted` | #4A5A52 | #A9B8B0 | Secondary text (AA on bg and surface) |
| `border` | #DFE4DD | #2C3A33 | Hairlines |
| `brand` | #174C3C | #7CC4A6 | Primary actions, links, icons |
| `on-brand` | #FFFFFF | #0B1511 | Text on brand/danger fills |
| `accent` | #D97736 | #E89A63 | Decorative only (icons, sun); not for small text |
| `accent-text` | #A4501B | #F0B088 | Accent-coloured text that meets AA |
| `danger` | #B42318 | #F97066 | Emergency, errors |

Dark mode follows `prefers-color-scheme`. All text pairs pass WCAG AA; axe checks run in CI.

## Typography

- Interface: **Inter** (Latin, Cyrillic, Greek, Vietnamese).
- Editorial headings: **Fraunces** (`font-serif`), Latin only; non-Latin locales use the interface font for headings.
- Script fallbacks: Noto Sans Devanagari, Bengali, Arabic, Thai; system fonts for Chinese, Japanese and Korean.
- Scale: hero 48–72px, page title 36–48px, section 30–36px, body 16–18px, small 14px, caption 12px.
  Devanagari, Bengali and Thai get a taller line height.

## Layout and shape

- Container max width 72rem with 20–32px gutters. Sections use 56–80px vertical spacing.
- Radius: cards 20px (`--radius-card`), controls 12px (`--radius-control`), chips fully rounded.
- Shadows: one soft shadow, only for floating menus.
- Minimum touch target 44px (buttons 48px).

## Components (Phase 1)

`Container`, `ButtonLink` (primary / secondary / ghost), `Badge` (neutral / brand / accent), `PageHeader`, `Section`,
`FeatureCard`, `PurposeGrid`, `Faq` (native `<details>`), `OfficialResourceList` (source + verified date),
`ExternalLink` (new tab with screen-reader notice), `LanguageSelector`, `CurrencySelector`, `MobileMenu`,
`LanguageSuggestion`, `CurrencyConverter`, `DestinationFilter`.

Phase 2: `Sourced` (text with numbered source footnotes), `PhotoSlot` (photo with credit, or placeholder), `InrPrice` (₹ first, then ≈ converted), `RatesNote`, `SaveButton`, `SavedPlaces`.

## Motion

Colour and rotation transitions only (150–200ms). Everything is disabled under `prefers-reduced-motion`.
No autoplay, no parallax, no popups.

## Imagery

The hero currently uses an original SVG illustration in brand colours. Licensed, authentic photography
(Rajasthan architecture, Kerala backwaters, Himalaya, heritage streets) is still to be sourced; each photo must
record its licence, photographer and alt text.

## Content style

Plain, friendly sentences. Lead with what matters. Label status honestly ("In development", "Phase 3").
Never use fear-based safety language or superlatives we can't source.
