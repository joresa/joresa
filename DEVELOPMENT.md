# John Renzo Sabado — Portfolio

A static personal portfolio site built with **React + Vite**. Dark, developer-style theme. Content is driven from a single data file so it's easy to update.

## Run locally

```bash
npm install      # install dependencies (first time only)
npm run dev      # start dev server at http://localhost:5173
```

## Build for production

```bash
npm run build    # outputs static files to /dist
npm run preview  # preview the production build locally
```

The `dist/` folder is fully static — drop it on any host (GitHub Pages, Netlify, Vercel, Cloudflare Pages).

## Editing content

All shared text lives in `src/data.js` — profile, stats, experience, skills, projects, certifications, education. Edit that file and every design updates.

## Designs

The site can hold several designs and show one at a time.

- **Switch the live design:** change `activeDesign` in `src/site.config.js`, then push.
- **Preview any design without switching:** add `?design=<name>` to the URL, for example `?design=classic`.
- **Add a design:** create `src/designs/<name>/App.jsx` (it imports its own `styles.css` and reads `src/data.js`), then register it in `src/designs/index.js`.

| Design | Look |
| --- | --- |
| `ledger` | Ledger-paper neutrals, blue ink accent, IBM Plex. Follows the visitor's light or dark setting. |
| `classic` | The original dark developer theme. |

Wording that belongs to one design only (its headline, for example) sits in that design's folder, such as `src/designs/ledger/copy.js`.

## Structure

```
index.html              # entry HTML
src/
  main.jsx              # loads the active design
  site.config.js        # ← which design is live
  data.js               # ← edit your content here
  designs/
    index.js            # list of designs
    classic/            # App.jsx + styles.css
    ledger/             # App.jsx + styles.css + copy.js
vite.config.js          # base: './' so it works on any host
```
