import { createRoot } from 'react-dom/client'
import posthog from 'posthog-js'
import App from './App.tsx'
import './index.css'

const posthogKey = import.meta.env.VITE_POSTHOG_KEY
if (posthogKey) {
  posthog.init(posthogKey, {
    api_host: import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com',
    defaults: '2025-05-24', // pageviews en cambios de ruta SPA + $pageleave con % de scroll
    person_profiles: 'identified_only',
    capture_exceptions: true, // errores JS -> Error tracking
    enable_heatmaps: true,
    capture_dead_clicks: true, // clics en cosas que parecen clicables y no hacen nada
    capture_performance: { web_vitals: true },
    session_recording: { maskAllInputs: true },
  })

  // Conversión principal: clic en cualquier enlace de WhatsApp, con la zona de la página
  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest?.('a[href*="wa.me"]')
    if (link) {
      const zone = link.closest('section, nav, footer')
      posthog.capture('whatsapp_click', { location: zone?.id || zone?.tagName.toLowerCase() || 'unknown' })
    }
  })
}

createRoot(document.getElementById("root")!).render(<App />);
