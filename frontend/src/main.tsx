import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import AppProviders from './app/AppProviders.tsx'
import { initializeTheme } from './lib/theme.ts'

initializeTheme()
document.documentElement.dataset.layoutProfile = import.meta.env.VITE_LAYOUT_PROFILE === 'compact-wide'
  ? 'compact-wide'
  : 'local'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </StrictMode>,
)
