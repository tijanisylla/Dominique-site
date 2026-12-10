# Dominique Caldwell, MSW, LSW — portfolio

One-page portfolio built with Next.js (App Router), React, and TypeScript, exported as static HTML. The visual direction (warm ivory, dusty rose, soft lilac, deep plum; serif display + sans body) is **provisional** until Dominique approves it.

## Commands

```bash
npm install
npm run dev              # local dev server
npm run build            # static export to ./out
npx serve out            # preview the export (or: cd out && python3 -m http.server 4173)
npm run build:fixtures   # preview export WITH local test artwork -> ./out-fixtures (see below)
npm run typecheck
```

## Preview vs. production

Copy `.env.example` to `.env.local` and fill in values (`src/lib/config.ts` reads them at build time).

| | Preview (default) | Production |
|---|---|---|
| Set | nothing | `NEXT_PUBLIC_SITE_ENV=production` and `NEXT_PUBLIC_SITE_URL=https://<domain>` |
| robots meta | `noindex, nofollow` | `index, follow` |
| robots.txt | `Disallow: /` | `Allow: /` + sitemap link |
| canonical, `og:url`, sitemap.xml | not emitted (sitemap empty) | self-referencing, from the domain |
| Placeholders, example social chips, setup notes | shown | hidden |

A production build **fails** if `NEXT_PUBLIC_SITE_URL` is not an `https://` origin, or if `NEXT_PUBLIC_USE_FIXTURES=true`.

## Settings to fill in (all optional until approved)

| Variable | Effect |
|---|---|
| `NEXT_PUBLIC_CONTACT_EMAIL` | Approved hiring email. While unset, the hero “Contact for hiring inquiries” button is omitted and, in production, the Contact email is hidden. |
| `NEXT_PUBLIC_CONTACT_PHONE` | Optional public phone (adds a call button in Contact). Leave unset unless Dominique explicitly approves it. |
| `NEXT_PUBLIC_RESUME_URL` | Approved public PDF (e.g. put `dominique-caldwell-resume.pdf` in `public/` and set `/dominique-caldwell-resume.pdf`). Shows “Download résumé” in the Résumé & Credentials section. The hero “View résumé” button always jumps to that section. **Never commit the private résumé.** |
| `NEXT_PUBLIC_LINKEDIN_URL` | Primary professional link (highlighted). |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Instagram. Set to `https://www.instagram.com/niqueysqueaky/` only after Dominique approves linking her personal profile; the label shows the handle. |
| `NEXT_PUBLIC_ART_URL`, `NEXT_PUBLIC_ART_LABEL` | Art portfolio or shop, and its visible label. |
| `NEXT_PUBLIC_OTHER_LINKS` | Other approved sites: `Label\|https://url,Label two\|https://url2`. |
| `NEXT_PUBLIC_SHOW_INDIANA_LSW` | `true` only after Dominique approves showing Indiana LSW publicly. Illinois LSW is always shown. License numbers are never published. |
| `NEXT_PUBLIC_SAME_AS` | Extra verified profile URLs for JSON-LD only. |

Only absolute `https://` URLs are accepted. Configured social URLs are added to the Person `sameAs`; empty ones are hidden in production.

## Content and design

- Copy: `src/content/site.ts`. Duties come from the résumé; **employment dates are omitted**: set `dates` on a role in `experience` once Dominique approves a public timeline. Degree years (MSW 2024, BSW 2022) and ASIST 2025 are in `credentials`.
- Design tokens (palette, fonts, spacing, radius, reveal timing): CSS variables at the top of `src/app/globals.css`.
- Dates: `dates` (a role) and `assignment.dates` (e.g. Centerstone’s school-based therapy assignment) are separate fields and both stay unset until Dominique confirms them. Her résumé shows Centerstone employment and the school-based therapy ending in different months; both can be right.
- Colors: `--warm` is the provisional warmer accent (buttons on hover, gallery caption rule). Contrast of text pairs was checked (all ≥ 5.4:1 for text on ivory, ivory-deep and lilac-soft; plum on ivory 13.7:1).
- The About text is third person from supplied facts. Replace with her own first-person words when she provides them.

## Replacing assets

1. **Artwork (hero feature + gallery):** put files in `public/art/` and add entries to `artworks` in `src/content/artworks.ts` (`title`, `medium`, `year`, descriptive `alt`, real `width`/`height`, optional `note`). Mark one `featured: true`. The first piece is the large gallery piece; the next two sit beside it on desktop; extras flow below. Proportions are preserved (never cropped).
2. **Placeholders** (hero frame, hero portrait, gallery slots) are neutral CSS blocks (`.ph`), shown in preview only. They disappear as real assets are added and are hidden entirely in production. Adjust `FEATURED_PLACEHOLDER` / `GALLERY_SLOTS` in `artworks.ts` if needed.
3. **Portraits** (both optional, hidden in production until set, in `src/content/artworks.ts`):
   - `aboutPortrait`: the warm, smiling photo shown in About (also supplies the JSON-LD `image`). Add `public/portrait-about.jpg`; use `focus` (e.g. `"50% 30%"`) for a tighter crop inside the frame without altering the file.
   - `creativePortrait`: the overalls photo. It is the **main hero image and runs the reveal** until an artwork is marked `featured`; then it moves to the small offset frame beside the art. Add `public/portrait-creative.jpg` (the frame uses the file's own aspect ratio, so nothing is cropped). The gallery is reserved for her own artwork.
   Use only originals Dominique approves; the Instagram grid is a visual reference only.
4. **Social preview (1200×630 PNG/JPG):** add `public/social-preview.png` and set `socialPreview` in `src/content/artworks.ts`. OG/Twitter images are emitted only with a production domain.

## Test fixtures

`npm run build:fixtures` copies `fixtures/art/*.svg` (made-up test images, not Dominique's work) to a temporary `public/_fixtures`, builds a preview export to `out-fixtures/`, then deletes the temporary copy. Fixtures cannot be enabled in production and never appear in `out/`. Run `npm run build` afterward to refresh `out/`.

## Always visible vs. optional

Always rendered, even in production with nothing configured: name, MSW/LSW credentials, the Chicago tagline, the “View résumé” jump link to Résumé & Credentials, Illinois LSW, degrees, ASIST, and experience. Hidden when their value is absent: hiring email button and Contact email, “Download résumé”, social links (and Contact/“Find me online” if none), Indiana LSW, dates, and all images.

## How I Work

`howIWork` in `src/content/site.ts` holds the three cards (In Schools, In Session, With Families). The descriptions are third person and drawn only from verified résumé duties; replace them with Dominique's own wording when she supplies it. The prints are pure CSS compositions (`.print-schools`, `.print-session`, `.print-families` in `globals.css`). On desktop, selecting a card (mouse, touch, Enter/Space, or arrow keys/Home/End) lifts it and swaps the shared panel; In Schools is open by default. On mobile, and with JavaScript disabled, all three descriptions are visible. Reduced motion removes the lift and fade and keeps an outline on the selected card.

## Hero reveal

Pure CSS (`.layer-plum`, `.layer-blush`, `.print`, `.reveal-text` in `globals.css`): a print slides out from behind its mat as plum and blush layers sweep away (~1s, transform/opacity only, plays once). The H1 and actions are never hidden or blocked; it works without JavaScript and is disabled under `prefers-reduced-motion`. Retune shape and pace once the featured piece is chosen. The only client JS is the gallery viewer (`src/components/Gallery.tsx`: Escape closes, arrow keys navigate, focus returns to the opened card).

## Launch checklist

1. Set production env vars and run `NEXT_PUBLIC_SITE_ENV=production NEXT_PUBLIC_SITE_URL=https://<domain> npm run build`.
2. Deploy `out/` manually.
3. Confirm `https://<domain>/robots.txt`, `/sitemap.xml`, and the canonical tag.
4. In [Google Search Console](https://search.google.com/search-console), add and verify the property, run **URL Inspection** on the homepage, confirm the user-declared canonical matches, **Request indexing**, and submit `sitemap.xml`.

## Current photos and draft social preview

- `public/portrait-creative-overalls-stone-arch.jpg` (544×689) is the main hero image with the reveal until an artwork is `featured`. `public/portrait-about-headshot.jpg` (828×559, landscape) is the About portrait (trial); its crop is `center`/`zoom` in `src/content/artworks.ts` (applied by `src/lib/portrait.ts`). Both files are low resolution (544 px wide), so swap in larger originals when Dominique has them and keep the same filenames or update the entries.
- `alternates/portrait-about-smiling-city.jpg` is the alternate About photo (not shipped). To switch, move it into `public/` and update `aboutPortrait` (suggested crop is in the comment in `artworks.ts`).
- `public/social-preview.png` (1200×630) is a **draft** composed from the headshot and the site palette. Regenerate it once the final photo or featured artwork is approved. It is emitted as `og:image`/`twitter:image` only in production builds.
- Both photos came from Dominique's Instagram and need her explicit approval before launch.

## Private references and review deploys

Keep the diploma, license record, letters, and private résumé **out of this repo, `public/`, and the deploy**. They are git-ignored by name (`private-reference/`, `*Diploma*`, `LSW*.pdf`, `Letter*.pdf`, the private résumé filenames) and must live outside the project folder. Never publish license numbers, addresses, dates of birth, signatures, phone numbers, or letter text. A public résumé download needs a separately approved PDF (`NEXT_PUBLIC_RESUME_URL`).

For a Netlify review deploy: run `npm run build`, upload **only the `out/` folder**, and keep preview (noindex) mode. Portraits pending approval should go on a protected (password or team-only) deploy; for a publicly reachable review build, comment out `aboutPortrait`/`creativePortrait` so placeholders show. Quick checks before uploading: `find out -type f \( -name "*.pdf" -o -name "*.webp" \)` should print nothing, and `grep -rIlE "<license number>|<street>" out` should print nothing.

### Public review build

`npm run build:review` makes a public-safe, noindex export in `out/`: portraits and the social preview are replaced by placeholders (`NEXT_PUBLIC_SHOW_PORTRAITS=false`) and their files are stripped from `out/`, credential images, résumé link and employment dates are removed, and an `X-Robots-Tag: noindex` header file is added. The script fails if any image/PDF, portrait reference, license-number/date patterns, unapproved dates, canonical tag, or missing noindex/robots disallow is found. Upload only `out/`. For a protected review with the real portraits, use plain `npm run build` and enable access protection on the host.

## Credential cards (diploma and licensure)

Résumé & Credentials has an **MSW Diploma** card and a **Professional Licensure** card.

- The "View diploma" / "View credential" buttons only render when `NEXT_PUBLIC_DIPLOMA_COPY` /
  `NEXT_PUBLIC_LICENSE_COPY` point to an **approved, redacted** web copy in `public/` (e.g.
  `/credentials/msw-diploma.jpg`). Never use an original. Unset means no button.
- The Indiana row needs `NEXT_PUBLIC_SHOW_INDIANA_LSW=true`; Illinois is a separate row behind
  `NEXT_PUBLIC_SHOW_ILLINOIS_LSW` (shown by default, supported by the IDFPR certificate, which stays private; set `false` to hide).
- Employment and assignment dates (Centerstone's employment vs. school-based assignment dates are kept separate) stay hidden until `NEXT_PUBLIC_SHOW_EXPERIENCE_DATES=true`.
- Draft redactions are kept outside the project in `~/Desktop/Dominique-private/redacted-drafts/`.
  `npm run build:credentials` makes a local-only preview in `out-credentials/` (never upload it).
- `npm run build:review` always strips these settings, so public review builds contain no credential images.
