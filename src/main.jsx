import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './site.css'
import { isMobileDevice } from './mobile.js'

const root = document.getElementById('root')

if (isMobileDevice()) {
  root.innerHTML = `
    <main class="mobile-unavailable" aria-labelledby="mobile-unavailable-title">
      <h1 id="mobile-unavailable-title">Oups, pas encore disponible pour mobiles.</h1>
      <p>Veuillez charger la page sur un PC pour continuer</p>
    </main>
  `
} else {
  import('./App.jsx').then(({ default: App }) => {
    createRoot(root).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  })
}
