# Specials dashboard maintenance

- Home page: top six featured, current promotions at `/#weekly-specials`.
- Dedicated page: `/specials/`, served directly as built HTML, supporting direct navigation and refresh on GitHub Pages.
- Both consume `src/data/weeklySpecials.js` and share card rendering, supplier links, quote form and visual assets.
- Weekly update: edit the single promotion array and review date. Update headline, source, restrictions, booking deadline, destination tags, confirmed eligible travel window and advertised starting price (if available); leave unknown fields blank. Keep stable IDs; never substitute a savings amount for a starting fare.
- `featured: false` lists offers on the dashboard without promoting them in the homepage's featured selection. `archived: true` hides offers from both customer views while retaining their records.
- Dates compare using America/New_York local booking dates; the book-by day is inclusive. If a supplier specifies an earlier deadline, check the supplier terms.
- `/specials/?review=1` is a non-authenticated review view for expired and archived public offer data. Local archive marks can be undone and affect only this browser. To archive permanently, set `archived: true` in the shared data file, or remove the record in an approved weekly update. The review view is not a security boundary and must not contain private advisor, pricing, or client information.
- Approved personalized links live in `src/data/supplierLinks.js`, not the weekly promotion list. Other suppliers route quotes to Amy. Supplier terms URLs are references, not affiliate booking links.
- A pull request runs a read-only build and tests and produces a downloadable review artifact. It does not publish. Main's existing GitHub Pages deployment workflow is unchanged.
