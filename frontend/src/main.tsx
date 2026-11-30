import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import AppProviders from './app/AppProviders.tsx'
import { initializeTheme } from './lib/theme.ts'

initializeTheme()
// Keep one deterministic layout profile so local and production render the
// same navigation, hero and map geometry at the same viewport size.
document.documentElement.dataset.layoutProfile = 'local'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </StrictMode>,
)
