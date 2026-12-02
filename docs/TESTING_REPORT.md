# Testing report

Dependency installation succeeded. `npm run build` succeeded (TypeScript and Vite). `npm run lint` passed without warnings after a state-effect fix.

Integrated browser checks: all nine routes loaded with the expected headings and titles. The homepage had no horizontal overflow at 1440, 1024, 768, and 390 CSS pixels. The mobile menu, 1887 timeline selection, literary comparison, and reflection prompt worked. No uncaught page errors appeared during those checks.

Pending verification: visual screenshot review, full keyboard accessibility audit, external source link and edition verification, and production deployment. Do not treat these as passed until executed.

## Phase 9 verification — 2 December 2026

- `npm run lint`: passed without warnings.
- `npm run build`: passed; TypeScript checking and Vite production build succeeded. Output JavaScript was approximately 436 KB before gzip and 141 KB after gzip.
- All nine routes loaded in the integrated browser with expected page headings. All referenced local images on those routes loaded; no broken image was observed after page loading.
- Homepage at 1920, 1440, 1024, 768, 390, and 360 CSS pixels: no horizontal overflow or clipped main title. A mobile screenshot prompted a reduction of the title size.
- Tested mobile menu navigation, historical timeline, novel comparison, tensions explorer, reflection prompt, schematic travel selection, and manuscript selection.
- Artifact dialog: opened, advanced with Right Arrow, closed with Escape, and returned focus to its opener. An initial Escape failure was fixed during this pass.
- Reduced-motion preference applied near-zero CSS transition duration.
- Direct refresh of `/gallery/life` worked in development. Direct refresh of `/gallery/ideals` worked in the local production preview on port 4173.
- Nine local images total approximately 1.27 MB after converting three modern photographs to WebP. Provenance and license details are listed in `IMAGE_CREDITS.md`.

Remaining: full WCAG audit, manual verification of every external source page, and an image provenance review of records flagged provisional. Browser screenshots were inspected for the homepage and a gallery at mobile size; they were not saved as deliverables.

## Production smoke test

After GitHub push, the connected Vercel project created a Ready production deployment at https://rizal-a-legacy-beyond-time.vercel.app/. In the production browser, all nine routes loaded with their expected headings. Direct refresh of `/gallery/ideals` worked. At a 390px viewport, the mobile menu and portrait artifact dialog worked; Escape closed the dialog. The portrait loaded. Separate HTTP HEAD checks returned 200 for all nine local image URLs. This is a smoke test, not a full production accessibility audit.
