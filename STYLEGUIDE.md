# Portfolio Style Guide

Conventions for keeping this site consistent as it grows. Follow these whenever you add a section, card, or component.

> The site holds several designs under `src/designs/` (see `DEVELOPMENT.md`). Section 1 applies to all of them. Sections 2 to 8 describe the **classic** design, whose files are `src/designs/classic/App.jsx` and `styles.css`; `preview.html` mirrors classic only. The **ledger** design keeps its tokens at the top of `src/designs/ledger/styles.css`: a 4px spacing grid, one accent, weights 400 to 600, no glows or gradients, and the date tab (`.tab`) used only on roles and projects.

## 1. Source of truth

All content lives in **`src/data.js`** — never hard-code copy inside components. Each section reads from one exported array/object. To change wording, tech tags, or add items, edit `data.js` only.

> `preview.html` is a standalone, no-build mirror of the app for quick looks. When you change content or markup in `src/`, mirror it in `preview.html` too (it inlines the same data and components).

## 2. Colors — use CSS variables, never raw hex

Defined in `:root` in `src/styles.css`. Never write a literal color in a rule; reference the variable.

| Variable | Use |
| --- | --- |
| `--bg`, `--bg-soft` | Page and recessed backgrounds |
| `--panel` | Default card background |
| `--border` | Card / divider borders |
| `--text`, `--text-dim` | Body text, secondary text |
| `--heading` | Headings and emphasized text |
| `--accent` (teal) | Primary accent — links, highlights, hover |
| `--accent-2` (blue) | Secondary accent — used sparingly to differentiate (e.g. Initiatives) |

## 3. Typography

Two families only: `--sans` (Inter) for everything, `--mono` (JetBrains Mono) for labels, tags, periods, section numbers, and small meta text. Don't introduce other fonts.

## 4. The card standard

**Every card uses the same hover.** It's defined once in `styles.css` and applied to a shared selector group:

```css
.stat, .job, .skillcard, .project, .pet { transition: var(--card-transition); }
.stat:hover, .job:hover, .skillcard:hover, .project:hover, .pet:hover {
  transform: translateY(var(--card-lift));   /* -4px lift */
  border-color: var(--accent);
  box-shadow: var(--card-glow);              /* accent glow */
}
```

**When you add a new card type:** add its class to those two selector lists. Don't write a new bespoke `:hover` — reuse the standard so motion stays uniform. A variant modifier may change *static* styling (e.g. a different accent on the icon) but must NOT override the hover. Initiatives reuse the plain `.project` card so they stay visually identical to Projects.

Card base recipe: `background: var(--panel)` (or `--bg-soft`), `border: 1px solid var(--border)`, `border-radius: 12px`, generous padding. No transition/hover needed locally — the shared rule handles it.

Tunable knobs (change once, applies everywhere): `--card-lift`, `--card-glow`, `--card-transition`.

## 5. Section structure

Every section follows the same skeleton:

```jsx
<section className="section" id="kebab-id">
  <h2 className="section__title">
    <span className="section__num">0N.</span> Section Name
  </h2>
  <p className="section__lead">Optional one-line intro.</p>
  {/* content */}
</section>
```

- **Numbering** is sequential (`01.`–`0N.`) in mono. When you insert a section, renumber the ones after it and update the order in both `App.jsx` (render order + nav `links`) and `preview.html`.
- **`id`** is kebab-case and must match the nav link href.
- **`section__lead`** is optional secondary copy under the title.

## 6. Naming (BEM-ish)

`block`, `block__element`, `block--modifier`. Examples: `project`, `project__name`, `project--init`. Keep new classes in this shape.

## 7. Tags / tech chips

Reuse the existing chip classes: `tag` (accent fill) or `tag tag--sm` (subtle, for tech lists). Wrap in `<div className="tags">` (or `tags tags--mono`). Don't create new chip styles.

## 8. Checklist for adding a section

1. Add data to `src/data.js`.
2. Build the component in `src/App.jsx` using the section skeleton + standard card classes.
3. Add it to the render order and the nav `links` array.
4. Give it the next section number; renumber later sections.
5. If it's a new card class, add it to the shared hover selector group in `styles.css`.
6. Mirror all of the above in `preview.html`.
7. Open `preview.html` to eyeball it.
