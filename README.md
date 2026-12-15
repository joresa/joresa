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

All text lives in `src/data.js` — profile, stats, experience, skills, projects, certifications, education. Edit that file and the whole site updates. No component changes needed for routine updates.

## Structure

```
index.html          # entry HTML + fonts
src/
  main.jsx          # React mount
  App.jsx           # all sections (Nav, Hero, About, Experience, Skills, Projects, Contact)
  data.js           # ← edit your content here
  styles.css        # dark developer theme
vite.config.js      # base: './' so it works on any host
```
