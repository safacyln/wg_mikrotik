// Araç sonucunun hemen altında gösterilen, bağlama uygun LogiSafe yönlendirmesi.
export function ResultCta({
  tool,
  eyebrow,
  title,
  text,
  href,
  label,
  secondary,
}: {
  tool: string
  eyebrow: string
  title: string
  text: string
  href: string
  label: string
  secondary?: { href: string; label: string }
}) {
  const withUtm = (url: string) =>
    `${url}?utm_source=tools.logisafe.net.tr&utm_medium=result_cta&utm_campaign=${tool}`
  return (
    <aside className="mt-[22px] flex flex-col gap-4 rounded-[3px] border border-amber-dim bg-[linear-gradient(90deg,rgba(255,138,61,0.08),rgba(255,138,61,0.02))] px-6 py-5 sm:flex-row sm:items-center">
      <div className="min-w-0 flex-1">
        <p className="mb-1 font-mono text-[10.5px] tracking-widest text-amber uppercase">{eyebrow}</p>
        <p className="mb-1 text-[16px] font-semibold text-text">{title}</p>
        <p className="text-[13.5px] leading-relaxed text-text-muted">{text}</p>
      </div>
      <div className="flex flex-none flex-col items-start gap-2 sm:items-end">
        <a
          href={withUtm(href)}
          data-cta={`${tool}_result`}
          className="rounded-[3px] bg-amber px-4 py-2.5 text-[13.5px] font-semibold text-bg transition hover:brightness-110"
        >
          {label} →
        </a>
        {secondary && (
          <a
            href={withUtm(secondary.href)}
            data-cta={`${tool}_result_secondary`}
            className="text-[12.5px] text-text-muted underline-offset-2 hover:text-amber hover:underline"
          >
            {secondary.label}
          </a>
        )}
      </div>
    </aside>
  )
}
