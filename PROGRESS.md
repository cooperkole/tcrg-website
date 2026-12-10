# TCRG website: progress

## Status
Current step: 14e done (v3 brief: docs/BRIEF-V3.md; V3 wins on conflicts, then V2). All planned steps (0-15, 14a-14e) done, plus Steps 16-17 (Cooper's 2026-11-29 feedback); next work comes from Cooper's feedback / open placeholders.
Live URL: https://cooperkole.github.io/tcrg-website/ (preview; custom domain not connected, see DEPLOY.md)   Repo: https://github.com/cooperkole/tcrg-website (public)

## Steps
- [x] Step 0: Plan approved (2026-11-25)
- [x] Step 1: Repo and stack (2026-11-25)
- [x] Step 2: Content (2026-11-25)
- [x] Step 3: Pages (2026-11-25)
- [x] Step 4: Design (2026-11-25)
- [x] Step 5: Photography (2026-11-25)
- [x] Step 6: SEO and basics (2026-11-25)
- [x] Step 7: Deploy and domain (2026-11-25)
- [x] Step 8: Closed early per Cooper (2026-11-26); its quality check goes at the end of the v2 steps
- [x] Step 9 (v2, 2026-11-26): Content fixes and de-emptying (bios hidden until present, designed monograms, recruiting status banner, wording, contact email, duplicate logos, role descriptions, group-photo slot, rebrand FAQ)
- [x] Step 10 (v2, 2026-11-26): Selected work (Climate A&R, Chemicals placeholder, Data Centers) + data-driven deck viewer
- [x] Step 11 (v2, 2026-11-26): Motion system (ClientRouter, GSAP + ScrollTrigger + SplitText, Lenis; reduced-motion fallback; Lighthouse mobile 94-97)
- [x] Step 12 (v2, 2026-11-26): Timelines (analyst week on Join, engagement process on Work, recruiting stepper on Join, origin on About; src/data/timelines.json)
- [x] Step 13 (v2, 2026-11-26): QA (builds, links, confidentiality, numbers, 375/768/1440, reduced motion, keyboard deck viewer, CLS, Lighthouse). iOS Safari NOT tested (no Xcode/device)
- [x] Step 14 (2026-11-26): Cooper's v3 feedback (see section below)
- [x] Step 15 (2026-11-27): grayscale headshots with color on hover, team counts beside AUM, Member Placement copy, BCG in featured placements, chemicals summary
- [x] Step 14a (v3, 2026-11-28): Image system: EditorialImage, sharp grade, hard edges, 3:2 / 4:5, caption (no credits, Cooper 2026-11-28), clip wipe. Also done early: Lower Manhattan deleted; Ballou beside the origin timeline; group photos in (see Step 14a notes)
- [x] Step 14b (v3, 2026-11-28): Composites: Custom House composite band (scrim, expert-call count + as-of date, delete tint block), Work split hero (Rowes Wharf 4:5 right; now a capped 3:2 inset under the lede). Already done in 14a: Lower Manhattan removed, Ballou two-column, group photos
- [x] Step 14c (v3, 2026-11-28): Home restructure (investors first): work + deck stack, statement + rail, headshot mosaic + placement strip; stats band (20+ analysts, 15+ projects completed, 72-page average deck; no PL/RL counts). Also (Cooper): About group photos = Project Groups 1 + 2 only, grayscale with colour on hover; "Our story" section removed, origin line moved under the About lede
- [x] Step 14d (v3, 2026-11-28): Pacing: reveals 450ms from 0.6 opacity + 14px, per item at 85% (earlier for short items), 70ms stagger capped at 350ms; statement fill done when fully in view; section padding ~1/3 less (100px desktop); About Leadership = side heading so Leadership/Advisors/Members are not 3 identical sections
- [x] Step 14e (v3, 2026-11-29): QA (V2 Step 13 + 1440/390 screenshots, grade contact sheet docs/qa/grade-contact-sheet.jpg, confidentiality grep, Lighthouse mobile 95-97). Fixed: headings held at 0.6 in full view, reveals stuck after scroll restore/#hash jumps, #deck link landing at the top, deck stack label-in-name

- [x] Step 16 (2026-11-29, Cooper): home placements 3 stacked per path; stats band order + expert calls rising +5/week; Work hero industry collage; deck contents list scrolls inside a pinned deck
- [x] Step 17 (2026-11-29, Cooper): 20+ analysts back on the band (between 72 and active projects); Work collage redone: vivid ungraded photos, bigger, touching, no captions
- [x] Step 18 (2026-11-29, Cooper): e-board order Fares, Cooper (Head of Operations, second in command), Luka; Pedro Da Costa moved to Research Leads; home members heading "The students behind the work", one row plus a faded row under a "Meet the team" button
- [x] Step 19 (2026-11-29, Cooper): Work hero is now a full-bleed strip of 8 vivid photos gliding right to left (no pause on hover); blue-cable photo replaced by Cooper's data center; his chips, renewables, hydrogen plant and pharma photos added
- [x] Step 20 (2026-11-29, Cooper): Synthesis now ends "with clear insights"; engagement process timeline redesigned (one weekly bracket, numerals that fill in, steps that brighten, turning loop arrow)

## Decisions (approved by Cooper)
- Palette: Ink #0E1A2B, Jumbo Blue #002E6D (links), Tufts Blue #3E8EDE (accent, large text/dark bg only; source brand.tufts.edu/guidelines/color), Ivory #F7F4EE, Candle White #F2EDE7, text-2 #5E5C57, hairline #D9D3C7
- Fonts: Newsreader (display) + Inter (body), self-hosted via Fontsource. Stack: Astro 7 static + plain CSS (tokens in src/styles/global.css; site is small and plain CSS keeps markup readable for future e-boards)
- Refs: centerview.com, hf.com, pwpartners.com
- URLs: /work, /about, /join; redirect pages at /blank, /blank-1, /blank-2
- Hosting: public repo on cooperkole, GitHub Pages via Actions
- Case studies: no client descriptors at all; client roster is a separate section, never mapped to sectors
- Clients (for investors) and member placements (for students) are two separate lists
- E-board (2026-11-26): Fares Danial (President), Luka Souza (Head of Research; staffing sheet says VP, Cooper said Head of Research), Cooper Kolehmainen (Head of Operations). Treasurer + Marketing removed from site. E-board also serves as Senior Advisors. Bios still placeholders
- Senior Advisors (2026-11-26): upperclassmen with 3+ projects; Monish Aswani + Henry Pan = RG Academy Heads; Poorna Chakraborty, Jonathan Trinh, Max Nielsen. RG Academy block on About. Bruno dropped
- Founders section (Mathis Weber, Otto Laakso) goes below all current staffing on About
- Stats band (2026-11-29, supersedes 2026-11-28): $700B+ AUM, 15+ projects completed, 72 pages avg deck, 20+ analysts, 2 active projects, expert calls as of today. Expert calls rise on their own: stats.json expertCalls.growth {from 2026-11-29, perWeek 5}; shown = 17 + floor(days x 5/7) (+1 every 1-2 days), computed at build and again in the visitor's browser (src/lib/grow.ts; StatsBand + PhotoBand). Reset value/from to the real count when known
- Stats band (2026-11-28, superseded above): AUM, 20+ Analysts, Active projects 2, 15+ Projects completed, 72 Pages average deck length, Expert calls; order = stats.json array. No PL/RL counts on the band (teamSize still feeds About counts)
- About (2026-11-28): no "Our story" section (Ballou image + origin stepper gone from the site; photos.ballouHall and timelines.origin kept in data, unused); site.origin is a second lede paragraph in the page head. Group photos: Project Group 1 + 2 only (board + new analyst class removed; originals still in HEADSHOTS/), kept in colour by grade-photos.mjs, CSS grayscale with colour on hover/focus (.ed-img-hover-color), 2 across
- Stats (Fall 2026, updated 2026-11-26): 4 PLs, 4 RLs, 20 Analysts (one group, no separate new class; each member card shows "Joined <semester>" from team.json joined); "Active projects" 2; "Expert calls as of <visitor's today>" 17 (date set client-side in StatsBand); "Cumulative AUM of clients served"; total projects = 2/semester x X years (X TBD)
- Member project codes (P3TR / Bain Cap) stored in team.json "project" but NOT rendered (no client-to-people mapping)
- Clients: home shows a right-to-left logo marquee (ClientRoster.astro; official SVG logos from each client's site in src/assets/clients/, fetched 2026-11-26, grayscale, sized by aspect ratio; anonymous fund as footnote). Mercer added 2026-11-26, status assumed past; not in AUM total (no public figure found)
- Guggenheim placement = Guggenheim Securities
- Placements: Citibank, Deutsche Bank, Jefferies added 2026-11-26. Home page shows placements.json "featured" (9, Cooper's order): Bain Capital, Warburg Pincus, Bridgewater, Bain & Company, Morgan Stanley, McKinsey, Jefferies, Citibank, Putnam
- Logo bar order: Mercer first, Bain Capital in Mercer's old slot (clients.json array order)
- Client names confirmed by Cooper 2026-11-25: CF Private Equity (cfprivateequity.com), CORE Industrial Partners (coreipfund.com); PWP = Perella Weinberg Partners; Warburg Pincus added to placements
- Combined AUM includes Tufts endowment value; unnamed fund excluded
- Recruiting: Spring 2027 starts mid-January 2027; add coffee-chat Google Form CTA on Join
- Headshots (2026-11-26): 31 added from HEADSHOTS/ ("Rachel Ap.jpg" = Natali Apridonidze) (Cooper's upload, left untouched) into src/assets/headshots/ as slug-name files (JPGs resized to 1200px wide). All person cards now 4:5 (compact member cards were square)
- Photos (Step 5): 6 Commons images in use, all checked by eye; credits in CREDITS.md + on-site captions. Rejected: Post Office Square, Back Bay night (hotel sign), Tisch roof, skyline from Tufts

## Placeholders still open
- [ ] E-board and Senior Advisor bios (optional "bio" in team.json/advisors.json; no bio line renders while empty)
- [ ] Headshots missing (monogram shown): Anvitha Paruchuri, Will Moldenhauer. (Senior Advisor headshots all in as of 2026-12-01.)
- [ ] Mercer status + AUM source
- [ ] Clients given a heads-up that their logos are on the site
- [ ] Spring 2027 exact recruiting dates + status
- [ ] Coffee-chat Google Form URL (Join block hidden until set); application URL (src/data/recruiting.json links)
- [ ] Placements: no entrepreneurship entries, so intro names banking/consulting/investing only
- [ ] Chemicals scope text (placeholder until supplied)
- [ ] PDF download of sample deck? (default: no; none shipped. If added, strip metadata first: PDF Author field = a member's name)
- [ ] Testimonial (hidden until supplied)
- [ ] Before launch: credit lines for the Work collage photos (3 of 4 are CC BY / BY-SA) unless the owners waive it
- [ ] Official Tufts campus photos (ask Tufts Communications): only Ballou Hall (Commons, snowy phone shot) in use; Tisch roof + Boston-from-hilltop have no usable image

## Key files
- docs/BRIEF.md: full brief (verbatim) + Decisions section
- astro.config.mjs (site = custom domain), public/CNAME
- src/layouts/Base.astro (fonts, global.css, Header, Footer; prop heroOverlay = transparent fixed header over hero; <ClientRouter /> + head script adding html.motion-intro on first load only; body script lazy-imports src/scripts/motion.ts unless prefers-reduced-motion)
- src/styles/global.css: full design system (tokens at top: palette, type scale, spacing). Accent Tufts Blue only on dark bg (eyebrows, footer headings, focus ring)
- SEO (Step 6): Base.astro props title/description/noindex; emits canonical (trailing slash), OG + Twitter summary_large_image, favicon-32 + apple-touch-icon, theme-color, Organization JSON-LD on home only (adds email once site.json contact.email is set). 404 = noindex, no canonical. src/pages/sitemap.xml.ts hand-written (add new pages to PAGES). public/robots.txt. public/og-image.jpg + icons built by scripts/brand-icons.mjs (sharp; mark cropped from logo)
- public/brand/: tcrg-logo.png (master 3973x1581, same as Logos/), tcrg-logo-navy.png + tcrg-logo-ivory.png (640px, trimmed) built by scripts/brand-logos.mjs (sharp)
- src/pages: index, work, about, join, 404. Redirects /blank* in astro.config.mjs `redirects`
- src/components: Header (sticky, .is-scrolled bg, mobile toggle), Footer (links + e-list), PersonCard (headshot via import.meta.glob of src/assets/headshots, else monogram; TBD -> "Name TBD"), StatsBand (hides TBD), ClientRoster, ContactCta (placeholder text while email empty)
- .claude/launch.json: astro-preview on :4321 (run npm run build first)
- Motion (Step 11): src/scripts/motion.ts (separate ~55 KB gz chunk, never loaded with reduced motion). Per astro:page-load, torn down on astro:before-swap: Lenis (wheel only, touch native; prevented inside [data-deck]; stopped while html.deck-lock), hero scale + parallax, SplitText masked line reveal of hero h1 (first load only; later navigations morph via transition:name); plain fade instead when splitting would change the line count (splitChangesLines, avoids CLS), staggered reveals (0.5s, start top 92%, clearProps), stats count-up (exact final text, visually-hidden real value), [data-statement] word fill, photo-band parallax, [data-hstrip] pinned horizontal scroll >=900px (native swipe below), magnetic .button (fine pointer). transition:name: site-logo (Header brand), page-title (every h1). Scripts that run once (Header, ClientRoster, DeckViewer) re-init on astro:page-load; DeckViewer global listeners use an AbortController. Hero LQIP: src/lib/lqip.ts (sharp, 32px pre-blurred WebP data URI; no CSS blur filter: it cost ~1.8s raster on mobile, perf 75 -> 96). GSAP 3.15 Standard no-charge license (all plugins free, incl. SplitText)
- Deck viewer (Step 10): src/data/decks.json (id, live, title, term, pages, source PDF in source/decks/, folder under public/, summary + sections for SR/SEO). scripts/build-deck.mjs <id> (needs `brew install poppler`) renders public/decks/<id>/{view 1600w, zoom 2800w, thumb 320w}/NN.webp (committed; CI cannot run it since the PDF is git-ignored). src/components/DeckViewer.astro (vanilla script; arrows/PageUp/Down/Home/End, +/-/0 zoom, ctrl-wheel/pinch zoom, plain wheel zooms only in full screen, drag pan, swipe, ?slide=N via replaceState, thumbnails = one Tab stop (roving tabindex), native fullscreen else (or if refused) .is-pseudo-fs overlay). case-studies.json "deck" links a card to it
- src/data/timelines.json (Step 12): analystWeek (phases with day positions 0=Tue..7=next Tue), engagement (subline + 5 steps; was site.json process), recruiting (steps + dates; was recruiting.json timeline), origin (3 entries). Components: Stepper.astro (recruiting, origin; rail via ::before/::after, --fill), WeekTrack.astro. Work page process markup inline (.process-pin)
- src/data/*.json: site (copy, services, contact, testimonials), team (eboard, members grouped projectLeads/researchLeads/analysts, founders, groupPhotos), advisors (intro + 5), clients (alphabetical, verify/anonymous flags), case-studies (+ sampleDeck.available=false), stats (TBD = hide), placements (path: banking/consulting/investing), recruiting (status upcoming, banner per status, timeline TBD)
- src/data/aum.ts: sourced AUM per client, aumLabel = "$700B+" (total 741.8 rounded down to $50B): Bain ~225 (Aug 2026), HarbourVest 167.9 (6/30/26), Cambridge Associates 326.7 regulatory AUM (Form ADV, 12/31/25), CF Private Equity 17.53 regulatory AUM (Form ADV, Oct 2026), CORE Industrial Partners 1.58 committed capital (site), Tufts 3.1 (5/2026)
- Photos (Step 14a): originals in source/photos/ + source/group-photos/ (git-ignored: 10 MB each with editing metadata; local only, copies in HEADSHOTS/); `node scripts/grade-photos.mjs` writes graded JPGs to src/assets/photos/ + src/assets/group-photos/ (place grade: 35% sat, 62% ink/slate/ivory duotone; people grade lighter; hero copied ungraded). src/data/photos.ts (alt, file, caption, author, license, focus). src/components/EditorialImage.astro = the one inset treatment (props src, alt, file, ratio 3:2|4:5, focus, caption, sizes; blur-up via lqip(path in src/assets)). .media-split = text 7fr + image 5fr (image sticky; steppers stay vertical inside). PhotoBand = home Custom House composite only (hard edges; Step 14b). Placement: home hero bostonDusk + customHouse band; work rowesWharf (4:5 in the page-head split, Step 14b); about ballouHall (beside story); join beaconHill 4:5 (beside recruiting timeline). CREDITS.md at root
- src/assets/headshots/, src/assets/clients/ (empty; README convention: photo field = file name there)
- .github/workflows/deploy.yml (withastro/action@v6 + deploy-pages@v5, on push to main). Build job env SITE_URL/BASE_PATH = github.io preview; delete when domain connects (DEPLOY.md step 4)
- Base path: astro.config.mjs reads SITE_URL/BASE_PATH (defaults = custom domain, '/'); redirect targets prefixed via to(). src/lib/paths.ts withBase()/stripBase(): ALL internal links/public assets must use withBase('/x')
- DEPLOY.md: domain cutover (Wix registrar + Wix DNS, no MX found 2026-11-25; verify TXT, A/AAAA, www CNAME cooperkole.github.io, HTTPS, rollback values)
- README.md (e-board guide; mentions src/assets/headshots/ and /blank redirects, which Steps 2-3 must create)

## Edit guide (which file changes what)
- Copy, services, contact email, FAQ, testimonials: src/data/site.json
- People: src/data/team.json (e-board, members, founders, group photo), src/data/advisors.json; headshots in src/assets/headshots/ (file name in "photo")
- Clients + logos: src/data/clients.json + src/assets/clients/; AUM figures (with sources): src/data/aum.ts
- Stats: src/data/stats.json ("TBD" hides a stat). Placements: src/data/placements.json
- Projects: src/data/case-studies.json; sample decks: src/data/decks.json + scripts/build-deck.mjs
- Recruiting status/links: src/data/recruiting.json; timelines (week, process, recruiting, origin): src/data/timelines.json
- Photos: put the original in source/photos/ (or source/group-photos/), run node scripts/grade-photos.mjs, add to src/data/photos.ts (or team.json groupPhotos) + CREDITS.md; render with EditorialImage

## Step 13 QA results (2026-11-26)
- Builds (custom domain + github.io preview): 0 warnings/errors. Links: 0 broken internal (both builds, incl. #anchors, srcset); Commons/CC/Instagram/Google Form return 200; LinkedIn blocks bots (not verifiable)
- Confidentiality: no client within 300 chars of any sector in text/alt/aria/meta on any page; deck title slide "Prepared for" is redacted; deck slide WebPs carry no metadata; decks.json/case-studies.json name no client
- Numbers: every figure traces to the brief/Decisions, stats.json or aum.ts (sourced); TBD stats hidden
- Lighthouse mobile (local preview): home 96/100/100/100, work 96, about 97, join 97 (a11y/BP/SEO 100, CLS 0 all pages). Home desktop 100/100/100/100
- Viewports 375/768/1440 checked by eye (375 in the browser pane; headless Chrome can't go below ~500px, so its 375 shots look clipped: not a site bug)
- Fixed in Step 13: placements strip snapped 20px past the gutter on load (scroll-padding-inline); "Join the e-list" wrapped at 768 (.button nowrap); deck thumbnails were 61 Tab stops (now roving tabindex: one stop, arrows/Home/End inside); full screen did nothing when the browser refuses native full screen (now falls back to the overlay); reveals used autoAlpha (visibility:hidden hid unrevealed headings/text from screen readers; now opacity only); statement band had aria-label on <p> (SplitText aria:'none') and dimmed words at 0.16 (now 0.47 = 3:1); unlit timeline steps faded to opacity .32 (failed contrast; now gray title + hairline marker/border); fonts preloaded (swap shifted the hero); hero line-split added a line at some phone widths (e.g. 412px) and shifted the hero: motion.ts splitChangesLines() measures first and uses a plain fade when it would; footer logo given explicit width
- Reduced motion: checked with Chrome --force-prefers-reduced-motion at 768/1440: all content visible and static, timelines drawn and lit, motion chunk not imported (Base.astro gate)
- Deck viewer keyboard: Tab into stage, arrows/PageUp/PageDown/Home/End, +/-/0 zoom, Tab through controls, thumbnails, Escape closes overlay with focus back on the stage, ?slide=N updates. Native full screen not testable in the app's browser pane (request never settles there)
- Not tested: real iOS Safari (viewer pinch/pseudo full screen, Lenis off on touch). Test on an iPhone after the domain is live, or install Xcode for the Simulator

## Step 14: Cooper's v3 feedback (2026-11-26)
- Photo credits removed site-wide (photographers consented to no credit; CREDITS.md kept as the record). PhotoBand now fades into neighbouring sections (mask + gradient between --band-above/--band-below; props fade both|top|none, size default|short|thin, above/below ivory|alt)
- Home: new hero copy; statement "actionable insights"; anonymous-client footnote removed; "How it works" brackets steps 02-04 as repeating weekly (timelines.engagement.repeatsWeekly; Work shows a Weekly tag); Expert insights band shorter, fades from top; "Where members go" = the 9 featured placements, static (no pinned horizontal scroll)
- Work: senior advisors 2-3; "Three recent projects."; deck summary: "About this deck" is sticky beside the section list (>=900px)
- About: FAQ removed (site.json faq deleted); Ballou band thin; two group-photo slots (Group 1/2) side by side
- Join: week-track labels in two rows (meetings above, stretches below) so they never overlap; current phase = raised white card + blue top bar, current label = blue pill
- Max Nielsen headshot replaced (HEADSHOTS/New Max N-2.jpg)

## Step 14a notes (2026-11-28)
- Grade contact sheet checked by eye: Custom House, Rowes Wharf, Ballou, Beacon Hill, Group 1, Board read as one set
- No mask-image/fade on any photo. Only remaining mask: the client logo marquee's edge fade (logos, not photos; left as is)
- Motion: [data-ed-img] frames wipe from inset(9% 7%) to full, scrubbed, done by the time the top reaches 60% of the viewport; picture drifts +/-4% at scale 1.08. Images are skipped by the opacity reveals (never faded from 0). Reduced motion: motion chunk not loaded, images static and fully visible
- Credits: none on the site. BRIEF-V3 asked for a caption credit; Cooper chose to remove it (2026-11-28), keeping the 2026-11-26 decision. Captions are place names only; CREDITS.md is the record
- Group photos (Cooper 2026-11-28, HEADSHOTS/): board.jpg ("FINAL TCRG BOARD"), group-1.jpg ("Bain Cap Project Group 1": renamed, client name kept off the site), group-2.jpg, new-analyst-class.jpg. About shows 4 across >=1000px, 2 across, 1 below 480px. team.json groupPhotos: label, photo, alt, focus; groupPhotosIntro
- Checked 1440 + 390 in the browser pane (About, Work, Join, Home band); build 0 warnings; no console errors

## Step 14b notes (2026-11-28)
- Home Custom House band = composite (src/components/PhotoBand.astro): hard edges, one left navy -> transparent scrim (stronger, still left-anchored, below 700px), eyebrow + line from site.json photoStatement, plus the expert-call figure from stats.json expertCalls (same source as StatsBand) with the visitor's "as of" date. Number counts up ([data-countup] added to the stats count-up selector). Old flat full-frame scrim and the size/overlay variants removed
- Work hero = .page-head-split: eyebrow/h1/lede left (7fr), Rowes Wharf 4:5 EditorialImage right (5fr) >=900px; stacks under the text below (max 28rem wide). No detached strip, no empty space under the hero
- Checked 1440 + 390 in the browser pane (home band, Work hero); build 0 warnings; no console errors

## Step 14c notes (2026-11-28)
- Home order: hero, stats, clients, selected work + deck stack, what we do (statement + rail), how it works, Custom House composite, members (mosaic + placement strip), testimonials (hidden while empty), CTA. Old standalone statement band and three-column pillars removed from home
- Selected work: Climate A&R + Data Centers cards (Chemicals filtered out on home only); deck stack = slides 1, 4, 13, 34, 49 from public/decks/climate-ar/view (slide 1 on top), links to /work/?slide=1#deck. CSS default = fanned (--fan: 1), so reduced motion gets a static stack; motion.ts scrubs --fan 0.12 -> 1
- Members mosaic: e-board + all members from team.json (deduped, TBD skipped), alt = name, no visible names, monogram tiles in the grid, lazy-loaded 200x250, grayscale -> colour on hover. 6 across at 390px
- Placements: featured 9 grouped Banking/Consulting/Investing in a native horizontal-scroll strip (.hstrip, no pin: Cooper wanted no pinned scroll)
- Checked 1440 + 390 in the browser pane; build 0 warnings; no console errors

## Step 14d notes (2026-11-28)
- Reveals (src/scripts/motion.ts reveal()): ScrollTrigger.batch per item, start = top at max(85%, 100% - item height) so an item never sits dimmed while wholly on screen; from opacity 0.6 + y 14 to 1, 0.45s power2.out, stagger amount min(0.35s, (n-1) x 70ms). Never from 0. Statement word fill starts at 0.6, scrubbed (no lag) from top 95% to bottom bottom
- Padding: --section clamp(3.25rem, 7vw, 6.25rem) (was max 8.5rem); page-head max 6.25rem/4rem (was 9/6); statement-band max 6.5rem (was 9.5); stats-band max 3.5rem (was 5)
- Template audit: Home, Work, Join have no 3 same-layout sections in a row. About had Leadership/Advisors/Members as heading-over-grid x3: Leadership now .lead-split (heading left 3fr, 3 cards right 9fr, >=1000px)
- Checked: build 0 warnings; no console errors; About 1440 + 390. Scroll-timing test needs the browser pane visible (hidden pane throttles rAF, so readings were unreliable): redo the "nothing mid-fade when fully in view" check in 14e QA with the pane shown

## Step 14e QA results (2026-11-29)
- Builds (custom domain + github.io preview): 0 warnings/errors. Links: 0 broken internal refs (408 per build, incl. #anchors, srcset)
- Audit script (browser pane, shown): scroll each page in half-viewport steps, list every element fully in view at effective opacity < 0.99, any mask-image, any viewport with no content. 1440 + 390, all 4 pages. Result after fixes: none, except intentional styles (client logos at 0.8, unselected deck thumbnails at 0.7) and the mosaic tiles mid-stagger right after a 400px jump (they finish within ~0.8s; normal scrolling brings rows in one at a time). Only mask: the client logo marquee edge fade (logos, not photos). No blank viewport-height gaps
- Fixed (src/scripts/motion.ts): (1) a wrapper revealed as one item (About .member-group / .academy / .placement-col, home .work-deck-text) waited for its top to reach 85%, holding its short heading at 0.6 while fully in view: reveal now splits DIV/UL wrappers taller than 15% of the viewport into their parts (3 levels; cards stay whole). (2) Items carried past their whole trigger range before measuring (scroll restoration on reload, #hash jumps, flings) never got onEnter and stayed at 0.6: a sweep on ScrollTrigger refresh + scrollEnd reveals any pending item already above the 85% line. (3) Home deck stack / "Read the redacted deck" -> /work/?slide=1#deck opened at the TOP of Our Work (the browser's smooth anchor scroll was cancelled by Lenis ~8px in): motion.ts jumps to the hash target with Lenis (offset = scroll-padding-top) and again on each refresh until the visitor scrolls
- Fixed (src/pages/index.astro): deck stack aria-label did not contain its visible caption (Lighthouse label-content-name-mismatch): now a visually-hidden lead-in + the visible caption
- Screenshots 1440 + 390 of every page checked by eye: hard image edges, no gaps, no mid-fade text. Founders cards looked 7px misaligned in one 390 shot: mid-stagger, aligned once settled
- Grade: docs/qa/grade-contact-sheet.jpg (no PR: we push to main; sheet in the repo instead). Custom House, Rowes Wharf, Beacon Hill share the slate grade; Group 1/2 shown grayscale as on site; hero ungraded by design (14a)
- Confidentiality: no client name within 300 chars of a sector word in text, alt, aria or meta on any page (the deck preview's alts are empty; its accessible name names the sector only). FLAG for Cooper: per V3 14c the home order puts the client logo section directly above "Selected work" (Climate A&R, Data Centers). Separate sections, lists not parallel (7 logos vs 2 projects), so within the rule as written; reorder only if Cooper wants more distance
- Lighthouse mobile (local preview): home 95/96/100/100, work 95/96/100/100, about 97/95/100/100, join 97/100/100/100; CLS 0 everywhere; LCP 2.5-3.0s. The a11y deduction is color-contrast on below-fold items still at the 0.6 pre-reveal opacity (Lighthouse can't scroll). With --force-prefers-reduced-motion all four pages score a11y 100 (perf 96-99), and an in-page contrast check after revealing finds no failures
- Reduced motion: motion chunk not requested (checked via Lighthouse network log); content static and visible
- Deck viewer keyboard: stage focusable; ArrowRight / End / Home update ?slide=2 / 61 / 1; thumbnails one Tab stop (+ the 8 section "View" links)
- Not tested: real iOS Safari (still no device/Xcode)

## Step 16 notes (2026-11-29, Cooper's feedback)
- Home placements: .hstrip strip replaced by .placement-cols (Banking, Consulting, Investing; 3 names each, stacked; 3 columns >=720px, one stack below). Featured list already had 3 per path. hstrip CSS/motion code left in place, unused
- Stats: see Decisions (order, growth). Same grown number in the stats band and the Custom House band
- Work hero: Rowes Wharf replaced by a 2x2 collage of 3:2 tiles (right column staggered down): Data centers (server racks, CC0), Wildfire detection (USFS fire lookout tower, public domain; no free wildfire-camera photo exists on Commons), Wind energy (Whitelee, CC0), Chemicals (petrochemical plant, Alberta, CC0). Public domain/CC0 only, because the site shows no credits. Graded with the place grade; recorded in photos.ts + CREDITS.md. Sector captions only, no client. Candidates for later: blockchain (bitcoin mining farm is CC BY, needs credit), sports stadium (several CC0)
- Deck contents (motion.ts, [data-toc-window]): the "About this deck" sticky column is gone. When the bottom of the contents window reaches the screen bottom, the whole deck pins and page scroll moves only the section list up inside its window, top edge fading (mask, 0 -> 4rem as it starts); unpins after the last section. Window = 50% of the viewport on desktop (list slides under the slideshow/thumbnails), and on phone the room left under "About this deck" so About stays fully visible. refreshPriority -1 (the process pin above shifts its start). Tabbing to a hidden section link scrolls the page to it. Reduced motion: plain full list, nothing pinned
- Checked 1440 + 390: pin engages at the right point and releases smoothly; opacity audit clean on home + work; #deck links land on the viewer; 0 broken links; confidentiality grep 0 hits; Lighthouse mobile home 95/96/100/100, work 95/96/100/100 (a11y deduction = unrevealed items at 0.6, as in 14e; 100 with reduced motion)

## Step 17 notes (2026-11-29, Cooper's feedback)
- Stats band order: AUM, 15+ projects completed, 72 pages, 20+ analysts, 2 active projects, expert calls (stats.json array order)
- Work hero collage replaced (supersedes the Step 16 collage): full container width under the lede, four tiles touching (gap 0), no captions, ungraded full colour (grade-photos.mjs VIVID set: resize only). Desktop: data center tall left, tanker wide top right, energy + stadium below; phone: data center + energy squares, then tanker and stadium full width 16:9. Markup inline in work.astro (Picture + LQIP), data-static so the reveals never fade it. Photos: ALMA correlator cabling (ESO, CC BY 4.0), Rampion offshore substation (Russss, CC BY-SA 4.0), chemical/products tanker Acadian (Gordon Leggett, CC BY-SA 4.0; picked over the Ramira tanker, which showed a shipping-company logo), Kashima stadium (CC0)
- Credits: CC BY / BY-SA photos are used WITHOUT an on-site credit line for now (Cooper 2026-11-29: site not live; he is contacting the owners and will add credits before launch if they don't reply). Licences in photos.ts + CREDITS.md. Old Step 16 collage files removed
- Checked 1440 + 390; opacity audit clean; 0 broken links; confidentiality 0 hits; Lighthouse mobile work 92/96/100/100, CLS 0

## Archive
- Steps 0-7 (2026-11-25): plan, Astro 7 repo, content, pages, design system, Commons photography, SEO (canonical/OG/JSON-LD/sitemap), GitHub Pages deploy (preview at /tcrg-website/). Cooper does DNS per DEPLOY.md; Wix untouched
- Step 8: folded into Step 13
- Step 9: contact email live, monograms, recruiting banner, rebrand FAQ, role lines, group-photo slot
- Step 10: Climate A&R deck (61 slides, 30 MB WebP in public/decks/climate-ar), 3 work cards, Chemicals placeholder
- Step 11: ClientRouter + GSAP (Standard no-charge license, SplitText free) + Lenis; hero LQIP via src/lib/lqip.ts (no CSS blur: cost 1.8s raster on mobile). Statement + photo-overlay copy is Claude's: Cooper to approve. Running Lighthouse once coincided with macOS revoking ~/Documents access: run it last
- Step 12: analyst week on Join only; process pinned >=1000px; matchMedia `all` condition so phones get motion
- Old site sample deck path /_files/ugd/9d2749_8fb3b9e74d164b37bc27f29706a4521a.pdf (possibly unredacted: don't reuse). Old site names are Spring 2026 only: don't reuse. Image candidates: docs/IMAGE-CANDIDATES.md

## Step 18 notes (2026-11-29, Cooper's feedback)
- team.json: e-board order is now Fares, Cooper, Luka (drives About leadership and the home mosaic order). Pedro Da Costa moved from analysts to researchLeads.
- stats.json teamSize (About group counts): Research Leads 4 -> 5, Analysts 20 -> 19. The home band's "20+ Analysts" is a separate entry and was left as is.
- Home mosaic: fixed columns (6 phone, 10 from 600px, 14 from 1000px) so exactly two rows show; row 2 fades out with a mask; tiles past row two are hidden; "Meet the team" is a button centred on row 2 (data-static, so the reveal tween does not overwrite its centring transform).
- Checked at 1440 and 375: 2 rows, 28 and 12 tiles; About shows the new order and Research Leads (5). 0 broken links.

## Step 19 notes (2026-11-29, Cooper's feedback)
- Cooper's photos (Images/, kept untracked like HEADSHOTS/) copied to source/photos as industry-data-center-aisle, -chips, -renewables, -hydrogen, -pharma; graded as VIVID (resize only, colour kept). The ESO blue-cable photo is removed from the site (CREDITS row marked unused).
- Strip order: data center, hydrogen plant, stadium, chips, offshore substation, pharma, tanker, renewables. Kept from Step 17: substation, tanker, stadium.
- Markup in work.astro: the set is rendered twice (copy aria-hidden, alt "") and the track moves by -50% with a CSS animation, so the loop is seamless. 95s per loop on desktop, 60s on phone; no :hover pause. Full bleed (outside .container), overflow hidden, no page-level horizontal scroll. Reduced motion: still, scrollable by hand, copy hidden.
- Only the first two photos load eagerly, the first with fetchpriority high; quality 55. Lighthouse mobile Work: 91 perf / 96 a11y (86 before those tweaks). 0 broken links, confidentiality 0 hits. No logos in the new photos.
- Sources of the five new photos unknown to me: Cooper is clearing them with the owners; credits before launch if needed. Pharma (738px) and chips (1000px) are small originals and may look slightly soft on large retina screens.

## Step 20 notes (2026-11-29, Cooper's feedback)
- timelines.json: Synthesis body ends "with clear insights" (was "a clear point of view").
- Engagement process (work.astro, global.css, motion.ts): the three "Weekly" tags are gone. One bracket over steps 2-4 labelled "Repeats weekly" (Step 20b: renamed, and the bracket clip now leaves 1.5rem above the line so the label is not cut off) (desktop: above the rail, spanning the weekly columns; phone: down the right of the weekly steps, label once on Research). Step numbers are large display numerals: outlined until reached, ink once lit, Jumbo blue for the current step (node too). Unlit titles and bodies sit at 0.28 opacity, 0.4rem low, and rise as they light. On desktop the bracket draws open from its centre as Research lights and its arrow turns twice through the weekly steps; pin length 1.3 -> 1.6 viewports. Phone keeps the per-step scroll lighting. Without motion everything is drawn and lit. A visually hidden line tells screen readers steps 2-4 repeat weekly.
- Checked at 1440 (start, mid, end of the pin) and 375. 0 broken links, confidentiality 0 hits.

## Step 22 notes (2026-12-01, Cooper's copy)
- advisors.json: bios added for all five Senior Advisors (Cooper's text). Light grammar edits: Henry "Bringing technical slide-making skills and knowledge of the biopharma space"; Max "at a wealth management firm in London".
- Headshots added for Henry Pan, Poorna Chakraborty, Jonathan Trinh (HEADSHOTS/, already 4:5; copied as-is). Every Senior Advisor now has a photo.

## Step 23 notes (2026-12-05, Cooper's feedback)
- stats.json: $500B+ AUM (aum.ts now rounds down to the nearest $500B; sources unchanged, total 741.8), 15+ projects, 70+ pages, 35+ "Active staff" (was 20+ Analysts), 2-3 active projects, 40+ "Expert calls per semester" (static: growth counter and "as of" date removed; the Custom House PhotoBand shows the same line).
- Home stats band: 2 columns x 3 rows on the left, all-group photo (HEADSHOTS/TCRG All-Group Photo.jpg -> source/group-photos/all-group.jpg -> src/assets/group-photos/all-group.jpg, 2400x3000 colour; grayscale with colour on hover like About) on the right from 1000px; photo below the stats on narrower screens. Cumulative-AUM footnote removed.
- Copy: "Read the redacted deck" -> "Read the deck"; "A complete, redacted read-deck" -> "A complete read-deck"; home deck-stack caption drops ", redacted". Left as is: DeckViewer meta "· Redacted" and "Client details are redacted."
- About renamed "The Team" (nav, footer, 404, page eyebrow, <title>). URL stays /about/.
- Mobile menu: the drop-down panel had background: inherit, which computed transparent, so page text showed through. Now solid ivory (ink on the home hero), with the header bar fully opaque while open.
- Checked 1440 + 375: build clean, no console errors, no horizontal overflow; menu checked on home (hero) and The Team (scrolled).

## Step 24 notes (2026-12-07, Cooper's feedback)
- About: group photo captions/alt "Project Group 1/2" -> "Project Talos Team" / "Project P3 Team" (file names unchanged); PL/RL/analyst section heading "Members" -> "Active Staff" (anchor #members unchanged).
- advisors.json: Poorna Chakraborty listed first.
- Cooper's headshot replaced (HEADSHOTS/Cooper Final Headshot.jpg, resized to 1200x1500).
- Removed one analyst from team.json; About analyst count 19 -> 18.
- Headshots (2026-12-09): Poorna Chakraborty replaced (final: NEW POORNA.jpg), Vivaan Misra added (HEADSHOTS/, already 4:5).
