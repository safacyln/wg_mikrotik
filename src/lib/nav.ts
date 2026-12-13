import { useSyncExternalStore } from 'react'
import { routeByPath, type RouteDef, type View } from '../routes'

const listeners = new Set<() => void>()

function subscribe(cb: () => void) {
  listeners.add(cb)
  window.addEventListener('popstate', cb)
  return () => {
    listeners.delete(cb)
    window.removeEventListener('popstate', cb)
  }
}

export function navigate(route: RouteDef) {
  if (window.location.pathname === route.path) return
  window.history.pushState({}, '', route.path)
  window.scrollTo({ top: 0 })
  listeners.forEach((l) => l())
}

/** Aktif görünüm; SSR sırasında initialView kullanılır. */
export function useCurrentView(initialView: View): View {
  return useSyncExternalStore(
    subscribe,
    () => routeByPath(window.location.pathname)?.id ?? initialView,
    () => initialView,
  )
}
