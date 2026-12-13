import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import type { View } from './routes'

export { ROUTES, SITE_URL } from './routes'

export function render(view: View) {
  return renderToString(
    <StrictMode>
      <App initialView={view} />
    </StrictMode>,
  )
}
