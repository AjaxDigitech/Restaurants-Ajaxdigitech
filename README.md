# Ajax Digitech — Restaurants Portfolio (`restaurants.ajaxdigitech.com`)

Dedicated one-page restaurant websites portfolio built on the **Ajax Digitech** Dark Minimalism + Metallic Editorial design system (`#050505` obsidian canvas, `Space Grotesk` + `Inter`, sharp `0px` architectural framing, `1px` hairline structural borders, and restrained metallic accents).

## Managing Restaurant Projects

All portfolio items, metrics, capabilities, process steps, and agency contact details live in:

- [`src/data/restaurants.ts`](src/data/restaurants.ts)

To replace showcase entries with live client sites:
1. Place optimized showcase photography in `public/images/`.
2. Update `RESTAURANT_PROJECTS` in `src/data/restaurants.ts`.
3. Add `liveUrl: "https://client-domain.com"` to any project entry to automatically render the **Visit Live Site** link inside the interactive case study modal.

## Commands

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check & export static production build into /out
```

Because `next.config.ts` enables `output: "export"`, `npm run build` outputs a standalone static site into `out/` ready for Vercel, Cloudflare Pages, Netlify, or static subdomain hosting on `restaurants.ajaxdigitech.com`.
