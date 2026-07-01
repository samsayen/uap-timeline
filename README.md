# The UAP Timeline

An interactive timeline of humanity's encounter with aliens and UAP — from painted
sky-beings and Roman prodigies through the airship wave, the saucer era, abduction
research, and the modern Pentagon-era disclosure push.

Credible and contested cases are presented side by side as serious threads in an
unfinished story: mass sightings, military encounters, government programs, contact
and abduction accounts, SETI and interstellar objects, and the politics of disclosure —
with proponents, key evidence, and skeptical explanations noted.

## Features

- **80+ curated events** across eight eras (through the current UAP era), each with a summary,
  a "why it matters" analysis, key figures, cross-links to related events, and references
- **Live Wikipedia integration** — each event's detail view fetches the current article
  summary and image from Wikipedia's public REST API (with graceful offline fallback)
- **Category filters** — ancient & mythic, sightings & waves, military encounters,
  government & secrecy, contact & abduction, science & SETI, culture & media,
  disclosure politics
- **Light / dark theme** — follows your system preference, toggleable, persisted
- **Deep links** — `index.html#roswell` opens straight to an event
- No build step, no dependencies, fully static

## Running it

Any static file server works:

```bash
cd aliens
python3 -m http.server 8000
# open http://localhost:8000
```

Or simply open `index.html` directly in a browser (the live Wikipedia panel needs
network access; everything else works offline).

To host it, drop the directory on any static host — GitHub Pages, Netlify, S3, nginx.

## Project layout

```
index.html         app shell and modal markup
css/styles.css     light/dark themes, timeline, modal, responsive layout
js/data.js         the curated event dataset (edit this to add events)
js/wikipedia.js    Wikipedia REST API client with sessionStorage caching
js/app.js          rendering, filters, era nav, modal, theming, deep links
```

## Adding events

Append an object to the `events` array in `js/data.js` — the schema is documented at
the top of the file. Events are sorted by `year` automatically (negative = BCE).
Set `wikipedia` to an English Wikipedia article title to enable the live summary panel,
and reference other events' `id`s in `connections` to cross-link them.
