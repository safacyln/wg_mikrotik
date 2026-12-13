// GA4 olay gönderimi (gtag index.html'de yükleniyor). SSR'da ve gtag yoksa sessizce geçer.
type Params = Record<string, string | number | boolean>
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', event, params)
}

/** logisafe.net.tr'ye giden tüm link tıklamalarını cta_click olarak say. */
export function trackOutboundCtas() {
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement | null)?.closest?.('a')
    if (!a) return
    const href = a.getAttribute('href') || ''
    if (!/^https:\/\/(www\.)?logisafe\.net\.tr/.test(href)) return
    track('cta_click', {
      link_url: href,
      link_text: (a.textContent || '').trim().slice(0, 80),
      placement: a.dataset.cta || 'other',
    })
  })
}
