# Lightning Ninja Academy — v2 (Redesign)

A ground-up redesign of [lightningninjaacademy.com](https://lightningninjaacademy.com) — conversion-focused, mobile-first, SEO/AEO-optimized. Pure static HTML/CSS/JS, no build step.

**Live target:** https://lnagym-v2.pages.dev

## Stack

- Static HTML (one file per page) + shared `css/style.css` + `js/main.js`
- No frameworks, no build step, no dependencies
- Fonts: Archivo Black (display) + Inter (body) via Google Fonts
- Micro-interactions: CSS hover states + IntersectionObserver scroll-reveal

## Site map

| Page | Purpose |
|---|---|
| `index.html` | Home — hero video, pillars, programs, social proof, story |
| `programs.html` | Classes, open gym, private lessons, specialty programs (with pricing) |
| `camps.html` | Summer camps 2026 (Event schema) |
| `birthday-parties.html` | $525 private-gym parties + GHL interest form |
| `pricing.html` | Full transparent price list |
| `schedule.html` | Google Calendar embed + iClassPro portal |
| `about.html` | Davis family story, coaches, facility, directions/parking |
| `contact.html` | GHL contact form + map + hours |
| `waiver.html` | GHL waiver form embed |
| `book.html` | Free trial booking (Acuity embed) — primary conversion page |
| `faq.html` | 20 question-style FAQs with FAQPage schema (AEO) |
| `summer.html` | **Ads landing page** — Summer Lightning Special, minimal nav |
| `careers.html` | Employment interest form (GHL) |
| `privacy-policy.html` / `terms-of-service.html` | Legal |
| `404.html` | Not-found page |

Plus `sitemap.xml`, `robots.txt`, and `llms.txt` (business summary for AI answer engines).

## Third-party integrations (preserved from v1)

- **Acuity Scheduling** — free trial booking (`book.html`, `summer.html`)
- **GoHighLevel forms** — contact, birthday interest, employment, waiver (via `link.msgsndr.com/js/form_embed.js`)
- **iClassPro** — customer portal, store/passes, camps, party booking, private lessons, check-in kiosk
- **Google Calendar** — weekly schedule embed
- **Google Maps** — location embeds

## Conventions

- Internal links are extensionless (`/programs`) to match Cloudflare Pages routing and canonical URLs. For local preview use a server that resolves them, e.g. `npx serve` or `wrangler pages dev .` (plain `python3 -m http.server` will not resolve extensionless paths).
- Every page: exactly one `h1`, unique `<title>`/meta description/canonical/OG tags, sitewide `SportsActivityLocation` JSON-LD + page-specific schema (FAQPage, Event, Service, BreadcrumbList).
- Mobile: sticky bottom CTA bar (<960px), 44px+ tap targets, lazy-loaded below-fold images with explicit width/height.

## Deploy

Cloudflare Pages: connect the repo, no build command, output directory `/`.
