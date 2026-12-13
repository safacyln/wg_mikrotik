import { TOOL_ROUTES } from '../routes'
import { NavLink } from '../components/NavLink'
import { CrossStrip } from '../components/CrossStrip'

export function HomeView() {
  return (
    <>
      <div className="mb-[30px] max-w-[680px]">
        <p className="mb-2.5 flex items-center gap-2 font-mono text-[11px] tracking-widest text-amber uppercase before:h-px before:w-4 before:bg-amber before:opacity-60">
          Ücretsiz Araçlar
        </p>
        <h1 className="mb-2.5 text-[27px] font-semibold tracking-tight text-text">
          Network ve ISP Mühendisleri için Ücretsiz Araçlar
        </h1>
        <p className="text-[14.5px] leading-relaxed text-text-muted">
          MikroTik WireGuard config üretimi, IP/subnet hesaplama, CGNAT kapasite ve netmap
          kuralları, Türkiye operatörleri için BGP RTBH community listesi. Hepsi tarayıcınızda
          çalışır; kayıt gerekmez, verileriniz hiçbir yere gönderilmez.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {TOOL_ROUTES.map((r) => (
          <NavLink
            key={r.id}
            to={r}
            className="rack-card block rounded-[3px] border border-border bg-surface px-6 py-5 transition hover:border-amber-dim"
          >
            <h2 className="mb-1.5 text-[16px] font-semibold text-text">{r.navLabel} →</h2>
            <p className="text-[13.5px] leading-relaxed text-text-muted">{r.summary}</p>
          </NavLink>
        ))}
      </div>

      <CrossStrip />
    </>
  )
}
