import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { routeByPath } from './routes'
import { trackOutboundCtas } from './lib/track'

const container = document.getElementById('root')!
const initialView = routeByPath(window.location.pathname)?.id ?? 'home'
const app = (
  <StrictMode>
    <App initialView={initialView} />
  </StrictMode>
)

trackOutboundCtas()

if (container.firstElementChild) hydrateRoot(container, app)
else createRoot(container).render(app)
