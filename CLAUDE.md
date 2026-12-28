# neilsang0.github.io — Neil Sangwaiya's personal site

This is Neil's own site. It is **independent of Solandor** and must stay that
way: separate repo, separate host, separate account, separate session.

## What it is
- A Vite + React + TypeScript + Tailwind + Framer Motion page (rebuilt 18 Sep
  2026 to Neil's "3D creator" spec, dark #0C0C0C, Kanit). Source in `site-src/`;
  `cd site-src && npm run build` writes `index.html` and `assets/` into the repo
  root, which is what Pages serves. Commit the build output. All copy lives in
  `site-src/src/content.ts`; the JSON-LD template is `site-src/index.html`.
- `shots/` are screenshots of Neil's own pages (solandor.co, bindler.co,
  GitHub, Apify) plus three rendered research cards; SSRN blocks headless
  capture so the paper cards are drawn from the paper facts instead.
- Also `robots.txt`, `sitemap.xml` and two IndexNow key files. The portraits
  were deleted on 27 Sep 2026.
- Hosted on **GitHub Pages** from this repo: `NeilSang0/neilsang0.github.io`,
  branch `main`, root. Push to `main` and Pages rebuilds in one to five minutes.
  There is nothing to "deploy" beyond `git push`.
- **No Cloudflare.** The Workers copy that once existed on the Solandor account
  was deleted on 12 September 2026. Do not recreate it. Do not run wrangler here.
- Git author is `nsangwaiya@gmail.com`. `bsangwaiya@gmail.com` is dead and is
  never used. `solandorhq@gmail.com` is mail routing only, not an identity.

## What Solandor is to this site
Neil founded Solandor, so the page says so and links to solandor.co as one of
the things he has built. That is the whole relationship. **Solandor does not
link back, in markup or in schema, by Neil's decision on 12 September 2026**, and
nothing from the Solandor repo (`gcc-capital-connector/`) is imported, referenced
or shared here. If a task needs the Solandor codebase, it is the wrong session.

## The parts that carry search value, keep them
- `<link rel="canonical" href="https://neilsang0.github.io/">`
- Person JSON-LD with `sameAs` to LinkedIn, GitHub, both SSRN papers, solandor.co
- ProfilePage/Person JSON-LD plus a FAQPage node whose answers are the exact
  strings the page shows, generated from `content.ts`.
- Real text in the HTML, never injected by script

## Content rules
- Every figure and claim is verified. The two SSRN papers, the credentials, the
  basketball record are all real. Do not add a claim Neil has not confirmed.
  Two lines were removed pending his word: a peer-review mention and a DIFC
  reference. They go back only if he says they are true.
- No phone number on the page. Email and LinkedIn are the contact routes.
- No long dashes in copy.

## Motion
FadeIn (whileInView, once), Magnet on the hero figures, scroll-driven marquee
rows, and the sticky stacking venture cards in `WorkSection` (useScroll on the
stack, each card scaling to `1 - (total-1-i)*0.04`). The cards are held to the
same height so the pile is even, which is why Bindler's catalogue and the Apify
tools sit in disclosures under the stack and not inside the card.

`components/Backdrop.tsx` is the finance backdrop behind the hero and every
dark sheet: a panning grid, a candle run and a price line, drawn from a fixed
seed so it is the same on every render, with the tile drawn twice and slid by
half its width for a seamless loop. It carries no numbers on purpose, so the
page can never show a figure that is not real. Both it and Magnet stop under
`prefers-reduced-motion`. `AnimatedText.tsx` is unused but kept.

## Sections (redesigned 27 December 2026)
`App.tsx`, in order: `Header` (fixed, marks the section you are in), Hero (with
`Instruments`: three wired frames labelled Publish, Build, Sell), `Tape` (a
ticker of figures that are all sourced further down the page), marquee strip,
About, **Work** (sticky stacking venture cards), Research, Experience,
**Training** (job simulations on a pinned horizontal rail, then credentials
with score bars that fill and count up), **Athlete** (basketball, with a half
court that draws on scroll), **Recognition** (honours open, skills in a
disclosure), FAQ, Contact. Each section ends in a `Bridge` link to the next.
`components/Section.tsx` draws the sheet; z-index rises 10 to 80. Basketball
lives in `ATHLETE` in `content.ts`, not in `HONOURS`. The horizontal rail and
the card stack are md-and-up only; phones get plain lists.

The fifteen-section build of 18 Sep 2026 is gone: Services, Projects and
Building said the same thing three times, and Simulations, Honours, Credentials,
Skills and Education were five sheets of list. Nothing was deleted from
`content.ts`; it all still renders, just collapsed.

FAQPage schema lives in `site-src/index.html` and is **generated** from
`FAQ` in `content.ts`. When an answer changes, regenerate it rather than
hand-editing, so the schema and the visible answer stay the same string.

Figures on the page are read off the live sites and dated in a comment above
them in `content.ts` (27 Dec 2026: Solandor 14,477 projects, 25 countries,
1,596 GW, 201 owner-checked; Bindler 41 workbooks, 17 free calculators, five
shelves). `shots/sol-home.jpg` and `shots/bin-home.jpg` were recaptured the
same day so no screenshot contradicts a number beside it. Headless Chrome
hangs on these pages with `--headless=new`; `--headless=old` with a fresh
`--user-data-dir` works.

## Still open
- Google Search Console verification: needs the meta tag from Neil, then
  request indexing. As of 12 September the page is not in Google's index.
- LinkedIn and SSRN "website" fields pointing here: Neil's to set.
- `STITCH-BRIEF.md` is the design brief; `github/PROFILE-README.md` is the
  profile README already live at github.com/NeilSang0.

## Knowledge Panel (15 Sep 2026)
Neil ruled this site is the founder "about" page for Solandor and Bindler, so
both now link here and share the entity ID `https://neilsang0.github.io/#person`
(Solandor `lib/site.ts` + `components/public/structured-data.tsx`; Bindler
`site/build_site.py` + `site/content/about.md`). Neil's 12 Sep "Solandor does
not link back" rule above was overturned by that ruling; the link stands. The
page carries a ProfilePage
graph; keep `description` equal to the meta description. The old portrait was
removed on 27 September 2026 at Neil's request. On 28 December 2026 he supplied
six new photos, now in `photos/` (re-encoded, so no EXIF): `car.jpg` is the hero
portrait, `id.jpg` is the schema `image` and `og:image` (`id-sm.jpg` is the
header mark), `court.jpg` and `gym.jpg` sit in the Athlete section, `view.jpg`
in the "Based in Dubai" block before Contact, `pro.jpg` beside the Contact
heading. The three instruments moved from the hero onto the About cards. Never add a `sameAs` profile Neil has not confirmed exists.
