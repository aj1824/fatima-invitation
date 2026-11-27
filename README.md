# Fatima & Ayan — Nikah Invitation (bride's side)

Emerald, gold-foil and frosted-vellum design. It covers only the **Nikah** and the **Nikah Dinner** at Kausar Baugh.

A static website: no build step, no framework, no dependencies.

## What guests see

1. **Opening (one tap):** the gold wax seal cracks in two and tumbles away with gold flakes. The emerald flap opens, the card slides out and its gold corners draw themselves. The translucent vellum overlay then peels away to reveal the ivory card with the names.
2. **Invitation:** the calligraphy writes in right-to-left, the names stamp in like hot gold foil, and the wax seal presses onto the card.
3. **Throughout:** gold botanical corners and event illustrations draw themselves as they scroll into view. Light moves across the vellum as the phone tilts, and soft candlelight drifts behind each section. Low-end phones get the finished state instantly.

## Run locally

Double-click `index.html`, or serve it with a small local server:

```
npx serve .
```

## Put it on GitHub and deploy on Vercel

1. On GitHub, create a new empty repository (e.g. `fatima-invitation`).
2. In this folder:
   ```
   git init
   git add .
   git commit -m "Bride's side Nikah invitation"
   git branch -M main
   git remote add origin https://github.com/<your-username>/fatima-invitation.git
   git push -u origin main
   ```
3. In Vercel, go to **Add New → Project**, import the repo, keep **Framework Preset: Other** with no build command, and click **Deploy**.

Every push to `main` then redeploys automatically.

## Changing the details

Edit **`config.js`**. It holds the names, the families giving their blessings, events, venues, map pins, countdown and music.

- **Personal links:** `…/?to=Khan%20Family` shows "To, Khan Family" on the envelope.
- **Kausar Baugh Lawns pin:** its exact location isn't published online, so the map currently searches by name. Paste its coordinates (`lat`, `lng`) into `config.js` for an exact pin. To get them, long-press the spot in Google Maps.
- **Music:** a soft built-in piece plays by default. To use your own song, add `song.mp3` next to `index.html` and set `music.file: "song.mp3"`.

## Project structure

```
index.html              page markup
config.js               ← all details
vercel.json             Vercel settings (caching, headers)
assets/
  css/
    base.css            emerald/gold tokens, layout, pausing off-screen animations, lite mode
    components.css      buttons, countdown, flip card, event cards, venue maps
    intro.css           emerald envelope → vellum card opening
    sections.css        vellum cards, gold botanical corners, invitation, closing
    responsive.css      scroll hint, small phones, short screens, desktop layout
  js/
    core.js  fx.js  motion.js  music.js  intro.js  app.js
    components/         countdown, carousel, venues, flipcard, emblems (gold seal + corners), ambient, scrollhint
```

After changing any CSS or JS, increase the `?v=1` number on the links in `index.html` so visitors' browsers fetch the new files.
