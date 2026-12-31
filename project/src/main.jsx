import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Pages are rendered to HTML at build time. Hydrating keeps that HTML on screen
// while the page's code loads. (createRoot would wipe it and show the loading
// screen first, which made the site feel very slow.) The marker comment is only
// there on fully rendered pages; the 404 page starts fresh.
if (root.innerHTML.includes('<!--$-->')) hydrateRoot(root, app)
else createRoot(root).render(app)

// After a new version goes live, a tab opened earlier can ask for a file that no
// longer exists. Reload once to pick up the new version.
window.addEventListener('vite:preloadError', (event) => {
  try {
    const last = Number(sessionStorage.getItem('vh-reload') || 0)
    if (Date.now() - last < 30000) return
    sessionStorage.setItem('vh-reload', String(Date.now()))
  } catch {
    return
  }
  event.preventDefault()
  window.location.reload()
})

// When the browser is idle, fetch the pages people open next, so they open at once.
const warmUp = () => {
  if (navigator.connection?.saveData) return
  import('./Component/Pricing.jsx').catch(() => {})
  import('./Component/SampleList.jsx').catch(() => {})
  import('./Component/Contact.jsx').catch(() => {})
}
window.addEventListener('load', () => {
  if ('requestIdleCallback' in window) requestIdleCallback(warmUp, { timeout: 5000 })
  else setTimeout(warmUp, 3000)
})
