# Aziz & Malika — Wedding Invite (v2)

Vite + React (JS), trilingual (ru default / en / uz) wedding invitation site. Modern-minimal
neutral design (white / sand / charcoal, Inter sans-serif) — deliberately distinct from the
older `wedding-invite` project (envelope animation, emerald/gold, serif type).

## Run it

```bash
npm install
npm run dev       # local dev server, usually http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # serve the built dist/ locally
```

## Project structure

```
src/
├── main.jsx                  # root render, imports global styles
├── App.jsx                   # composes all sections inside I18nProvider
├── styles/                   # tokens.css (design tokens) + global.css (reset/base)
├── i18n/                     # I18nContext (Provider + useTranslation) + translations.js
├── data/config.js            # ALL placeholder constants — see swap table below
├── hooks/useCountdown.js      # live countdown hook
├── lib/                       # calendar.js (ICS/Google Calendar), maps.js (Yandex/Google URLs)
└── components/                # one section per component, plain CSS Modules
```

## Content & language

- Languages: Russian (default), English, Uzbek — via `src/i18n/translations.js`.
- Switch with the RU/EN/UZ pill in the top-right corner; choice persists in `localStorage`
  (`wi2_lang`).
- Couple names stay Latin `Aziz & Malika` in every language.

## RSVP behavior

`config.rsvp.endpoint` (in `src/data/config.js`) controls the RSVP form:

- **Empty string (default):** no network call. The form validates client-side, then shows the
  success state and logs the collected payload to the browser console — safe for local review.
- **Set to a real endpoint** (e.g. a Formspree form URL `https://formspree.io/f/xxxx`): the form
  POSTs a `FormData` body there and shows success/error based on the response.
- Alternative: skip the form entirely and embed a Google Form via `<iframe>` inside
  `src/components/Rsvp.jsx`.

## Placeholder swap points

Everything below is placeholder content pre-approved for Aziz & Malika. Swap it before going
live:

| # | What | Where | Current default |
|---|------|-------|------------------|
| 1 | Couple names | `src/data/config.js` (`config.couple`) + `hero.names` / `footer.names` in `translations.js` | Aziz & Malika |
| 2 | Date (display) | `translations.js` → `hero.date`, `footer.date` (all 3 languages) | 18 September 2027 / 18.09.2027 |
| 3 | Time (display) | `translations.js` → `hero.time`, `schedule.items` | 17:00 |
| 4 | Countdown instant | `src/data/config.js` → `config.weddingIso` | `2027-09-18T17:00:00+05:00` |
| 5 | Venue name | `config.venue.name` + `translations.js` → `map.venue` | Grand Mirzo banquet hall |
| 6 | City / address | `config.venue.city` / `.address` + `translations.js` → `map.address` | Tashkent, Uzbekistan |
| 7 | Map coordinates | `config.coords = { lat, lon, zoom }` | `{ lat: 41.2995, lon: 69.2401, zoom: 16 }` |
| 8 | Hero photo | `public/images/hero-placeholder.jpg` (add the file, then update `Hero.module.css` `.hero` background per the inline comment) | CSS gradient |
| 9 | Love-story photos | `public/images/story-1.jpg` … `story-3.jpg` (optional — wire into `LoveStory.jsx`) | none / text only |
| 10 | Static map image | `public/images/map-static.png` (swap the placeholder block in `MapDirections.jsx`) | sand placeholder block |
| 11 | RSVP endpoint | `config.rsvp.endpoint` | `''` (simulated success, see above) |
| 12 | Gift / registry details | `translations.js` → `gift.text`, optionally `config.gift.account` | generic "presence is the best gift" note |
| 13 | Calendar event metadata | `config.event` (`title`, `location`, `start`, `end`, `description`) | derived from couple/venue/date above |
| 14 | Favicon monogram | `public/favicon.svg` | neutral "A&M" SVG monogram |

## Notes

- Countdown target is anchored to Tashkent time (`+05:00`), so every viewer sees the same
  countdown regardless of their own timezone.
- Map buttons open Yandex Maps / Google Maps in a new tab (`window.open(..., '_blank', 'noopener')`) —
  no app-deep-link logic, web-only by design.
- `npm run build` produces a relative-base (`base: './'`) build, safe to open via `file://` or host
  under a sub-path.
