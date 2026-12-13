# tools.logisafe.net.tr

LogiSafe ücretsiz network araçları (React + Vite + Tailwind), Cloudflare Pages üzerinde.

## Yapı
- Her aracın kendi URL'i var; tanımlar `src/routes.ts` içinde (başlık, açıklama, rehber metni, SSS).
- `npm run build` → client build + SSR build + `scripts/prerender.mjs`:
  her route için statik `dist/<path>/index.html` (meta, canonical, OG, JSON-LD dahil),
  `sitemap.xml` ve `404.html` üretir. Tarayıcıda React hydrate eder.
- Yeni araç eklemek: `src/views/` altına view, `src/routes.ts`'e route, `App.tsx`'e nav ikonu ve render satırı.

## Cloudflare Pages
- Build command: `npm run build`
- Output directory: `dist`
