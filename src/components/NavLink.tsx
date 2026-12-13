import type { ReactNode } from 'react'
import type { RouteDef } from '../routes'
import { navigate } from '../lib/nav'

export function NavLink({
  to,
  className,
  children,
}: {
  to: RouteDef
  className?: string
  children: ReactNode
}) {
  return (
    <a
      href={to.path}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
        e.preventDefault()
        navigate(to)
      }}
    >
      {children}
    </a>
  )
}
