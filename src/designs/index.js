// Registry of designs. Each one is a folder with its own App.jsx and styles.css,
// and all of them read the same content from src/data.js.
// To add a design: create src/designs/<name>/App.jsx and add a line here.
export const designs = {
  classic: () => import('./classic/App.jsx'),
  ledger: () => import('./ledger/App.jsx'),
}
