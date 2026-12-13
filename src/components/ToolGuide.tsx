import type { RouteDef } from '../routes'
import { TOOL_ROUTES } from '../routes'
import { NavLink } from './NavLink'

export function ToolGuide({ route }: { route: RouteDef }) {
  const others = TOOL_ROUTES.filter((r) => r.id !== route.id)
  return (
    <section className="mt-12 max-w-[760px] border-t border-border-soft pt-8 text-[14.5px] leading-relaxed text-text-muted">
      {route.sections.map((s) => (
        <div key={s.heading} className="mb-8">
          <h2 className="mb-3 text-[19px] font-semibold tracking-tight text-text">{s.heading}</h2>
          {s.paragraphs?.map((p, i) => (
            <p key={i} className="mb-3">
              {p}
            </p>
          ))}
          {s.list && (
            <ul className="list-disc space-y-1.5 pl-5 marker:text-amber">
              {s.list.map((li, i) => (
                <li key={i}>{li}</li>
              ))}
            </ul>
          )}
        </div>
      ))}

      {route.faq.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-3 text-[19px] font-semibold tracking-tight text-text">
            Sıkça Sorulan Sorular
          </h2>
          <div className="space-y-2">
            {route.faq.map((f) => (
              <details
                key={f.q}
                className="group rounded-[3px] border border-border bg-surface px-4 py-3"
              >
                <summary className="cursor-pointer list-none font-medium text-text marker:hidden">
                  <span className="mr-2 font-mono text-amber group-open:text-teal">›</span>
                  {f.q}
                </summary>
                <p className="mt-2 pl-4">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      )}

      <div className="mb-2">
        {route.id !== 'home' && (
          <>
        <h2 className="mb-3 text-[19px] font-semibold tracking-tight text-text">
          Diğer ücretsiz araçlar
        </h2>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {others.map((r) => (
            <li key={r.id}>
              <NavLink
                to={r}
                className="block rounded-[3px] border border-border bg-surface px-4 py-3 transition hover:border-amber-dim"
              >
                <span className="block font-medium text-text">{r.navLabel} →</span>
                <span className="text-[13px]">{r.summary}</span>
              </NavLink>
            </li>
          ))}
        </ul>
          </>
        )}
        <p className="mt-5 text-[13.5px]">
          Kurulum ya da proje desteği mi gerekiyor?{' '}
          <a
            href="https://logisafe.net.tr/iletisim/"
            className="text-amber underline-offset-2 hover:underline"
          >
            LogiSafe ekibiyle iletişime geçin
          </a>
          .
        </p>
      </div>
    </section>
  )
}
