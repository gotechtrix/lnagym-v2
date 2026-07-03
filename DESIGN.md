# DESIGN.md — Electric Storm system (lnagym-v2)

## Committed identity (preserve; don't second-guess)
- Dark near-black navy base (#0a0f1e-family), electric-yellow bolt gradient (--grad-bolt: #fdc903 → #f49d27) as the committed brand color, logo blue (#38b8ea) secondary. Color strategy: Committed (yellow carries CTAs/accents on dark).
- Type: Archivo Black (display, uppercase) + Inter (body). Base body ≥17px; nothing under 16px except footer fine print.
- Lightning-bolt motif from logo-icon.png. Photos open in the shared lightbox (js/main.js).
- Buttons: bolt-gradient primary ("Book a FREE Trial Class"), outlined secondary. Sticky bottom CTA bar on mobile.

## Rules for new work
- One h1/page; heading scale via clamp(); text-wrap: balance on headings.
- Kicker eyebrows ("— SECTION NAME") are currently overused — do NOT add new ones; remove when reworking a section unless it earns it.
- No side-stripe borders, no gradient text, no identical icon-card grids, no cream.
- Body text contrast ≥4.5:1 on the dark base (use #e8ecf5-family ink, not gray).
- Every image: real asset from assets/images/, correct intrinsic width/height attrs, descriptive keyword-natural alt text.
- Facts come from PRODUCT.md only. Reviews are real Google reviews (see index.html testimonials) — never invent quotes.
- JSON-LD sitewide: SportsActivityLocation + page-type schema; keep sitemap.xml, llms.txt, canonicals in sync with any URL changes.
