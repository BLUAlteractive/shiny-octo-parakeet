# MAIN CHARACTER

**Everybody deserves merch.**

Upload one photo, pick a universe, and get back a limited-edition collectible —
trading cards, action-figure packaging, posters, engraved plaques, and a
numbered 1-of-1 box.

This repo holds the front door: a landing page with a working **card studio**
that renders a real, downloadable collectible card in the browser before the
visitor spends a dollar.

---

## Run it

No build step, no dependencies.

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly from disk works too.

## What's here

```
index.html              landing page + studio
assets/css/styles.css   the whole design system
assets/js/universes.js  the ten universes (colours, series names, defaults)
assets/js/card.js       canvas renderer — preview and download are one code path
assets/js/app.js        controls, photo handling, waitlist
docs/business-plan.md   market, attention, profit, unit economics
docs/launch-checklist.md the first ten drops, filmed
```

## The studio

The configurator is the product demo *and* the lead magnet:

1. **Drop a photo** — read with `FileReader` and drawn straight to canvas. It
   never touches a server, which is why the page can promise that plainly.
2. **Choose a universe** — ten art directions in `universes.js`. Each one sets
   the card's gradient, foil accent, series name, and default edition title.
3. **Name the legend** — name, edition title, signature move.

The canvas is 750×1050 (a 2.5×3.5in card at 300dpi), so the PNG a visitor
downloads is already print-ready. Preview and download render through the same
`MCCard.render()` call — there is only one layout to keep honest.

### Adding a universe

Append an object to `UNIVERSES` in `assets/js/universes.js`:

```js
{
  id: 'noir',
  emoji: '🕵️',
  label: 'Detective',
  series: 'COLD CASE SERIES',
  ink: '#0b0b0d', wash: '#2b2f38', accent: '#c9d6e5', paper: '#0b0b0d',
  defaultTitle: 'CASE FILE 001'
}
```

`ink` → `wash` is the background gradient, `accent` is the foil, and `paper` is
the text colour that sits on top of the accent (so it needs contrast against
it). The chip in the picker builds itself.

## Collecting signups

The waitlist form ships **disconnected on purpose**. With no backend set, it
saves entries to `localStorage` and says so, rather than pretending an email was
captured.

To go live, set one constant in `assets/js/app.js`:

```js
const FORM_ENDPOINT = 'https://formspree.io/f/xxxxxxx';
```

It POSTs `{ email, who }` as JSON — any endpoint that accepts that will do
(Formspree, Basin, a Cloudflare Worker, your own API).

## Deploying

It's a static site: GitHub Pages, Netlify, Cloudflare Pages, or an S3 bucket
all work with zero configuration. For GitHub Pages, push this branch and point
Pages at the repository root.

## Before you take money

- Register the trademark before putting ™ on anything — the copy currently says
  MAIN CHARACTER without it.
- Add terms covering photo rights and likeness, plus a refund policy.
- Every universe here is a *genre*, not a franchise. Keep it that way: "Rock
  Star" is fair game, a specific studio's superhero is not.
