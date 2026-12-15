import React from 'react'
import ReactDOM from 'react-dom/client'
import { activeDesign } from './site.config.js'
import { designs } from './designs/index.js'

// ?design=<name> previews a design without changing what is live.
const requested = new URLSearchParams(window.location.search).get('design')
const name = Object.hasOwn(designs, requested) ? requested : activeDesign
document.documentElement.dataset.design = name

designs[name]().then(({ default: App }) => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
})
