import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import AppProviders from './app/AppProviders.tsx'
import { initializeTheme } from './lib/theme.ts'

initializeTheme()

// Keep local development as the reference view while applying the compact
// desktop profile to production builds as a safe fallback. This prevents a
// missing Vercel env variable from silently bringing back the oversized
// navigation and hero positioning.
const layoutProfile = import.meta.env.VITE_LAYOUT_PROFILE
  ?? (import.meta.env.PROD ? 'compact-wide' : 'local')
document.documentElement.dataset.layoutProfile = layoutProfile

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </StrictMode>,
)
