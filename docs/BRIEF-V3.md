# TCRG website: Step 14 brief (image system + home page restructure)

Applies on top of `docs/BRIEF.md` and `docs/BRIEF-V2.md`. Where this file conflicts with either, this file wins. Same session protocol: one step per session, update `PROGRESS.md`, commit, push, say "Step 14x done, safe to clear," stop. Append this file to the repo as `docs/BRIEF-V3.md` and add Steps 14a-14e to `PROGRESS.md`.

Live site: https://cooperkole.github.io/tcrg-website/ (Astro, static, GitHub Pages)

## Why Step 14 exists (audit, 2026-11-27)

Content parity with the old Wix site is done (services, roles, weekly analyst timeline, recruiting timeline, deck viewer). Only the group photo is still missing. The site still feels empty and "AI-built" for design reasons, not content reasons:

1. Images are used as section dividers, not content. Every secondary photo is a full-bleed strip with feathered (fade-to-background) edges and nothing on it or referring to it.
   * Home, Custom House band: feathered top, hard-cut bottom (inconsistent), and a darker blue tint rectangle across the middle column that does not align with anything (looks like a bug).
   * Work, Rowes Wharf: cropped strip under a text-only hero, separated by ~half a screen of empty space.
   * Work, Lower Manhattan: pink sunset clashes with the navy/ivory palette, NYC image for a Boston group, no text, followed by ~500px of blank space before "Sample work".
   * About, Ballou/Jumbo: feathered on all edges (vignette look), washed out.
2. The two strongest visual assets are buried. The 61-slide deck is mid-page on Work; the ~30 uniform headshots are only on About. The home page has no people and no work product.
3. Pacing. Reveals still leave sections at 30-50% opacity mid-scroll; several sections repeat the eyebrow/heading/3-column template; section padding is ~150-250px.

## Decisions (Cooper, 2026-11-28)

* Approved: the image system, home restructure, and pacing changes below.
* Home page audience order: investors first, recruits second (consistent with the original brief's investor-facing home). Revisit only if Cooper says otherwise.
* Chemicals: removed from the home page (home shows two project cards plus the deck preview). Keeps its labeled placeholder on Our Work. Supersedes BRIEF-V2 Step 10 for the home page only.
* Lower Manhattan photo: removed. Not replaced unless a Boston/Tufts image with a compatible license is supplied (keep CC credit rules from the original brief).
* No feathered/faded image edges anywhere on the site.
* Photo credits (2026-11-28, after 14a): removed. Captions show the place name only; the Step 14a credit line and the CC credit rule above do not apply (photographers consented to no credit). CREDITS.md stays the record.

## Step 14a: Image system (one treatment, applied everywhere)

Build a single `<EditorialImage>` component and migrate every non-hero, non-headshot, non-deck photo to it.

* Color grade into the palette. Duotone or desaturate + navy-tinted shadows / ivory highlights, done at build time (preferred: `sharp` pipeline) or via a CSS `filter` + blend overlay. All photos must read as one set. Keep originals in `source/`.
* Hard edges. Remove every `mask-image` / gradient-to-background feather. Images sit on the grid (inset), not full-bleed, unless they are a composite band (14b).
* One aspect ratio family: 3:2 for landscape inset, 4:5 for portrait inset. `object-fit: cover` with an explicit focal point per image (data attribute).
* Caption system: hairline rule above, small-caps caption below ("CUSTOM HOUSE TOWER, BOSTON"), photo credit in the same line, right-aligned, smaller. Credit must not collide with the fixed nav.
* Reveal: scroll-linked `clip-path: inset()` wipe (or subtle in-frame parallax, max ~8% translate). No opacity fade from 0. Static under `prefers-reduced-motion`.
* Keep AVIF/WebP + `srcset` + blur-up LQIP from v2.

## Step 14b: Composites (every image carries content)

* Home, Custom House band becomes a composite: hard edges top and bottom, a single left-side gradient scrim (navy -> transparent), and on the image: the "Expert insights" eyebrow, the existing line, plus the expert-call count pulled from the same data source as the stats band (with its "as of" date). Delete the misaligned tint block.
* Our Work hero becomes a split layout: headline + subline left, Rowes Wharf as a framed 4:5 `<EditorialImage>` right. Remove the detached strip and the empty space under the hero. Mobile: image stacks under the text.
* Our Work, Lower Manhattan: delete the image and the blank space after it.
* About, Ballou/Jumbo: inset 3:2 `<EditorialImage>` with caption, placed beside the "Our story" origin timeline (two-column), not as a standalone band.
* About, group photo slot: keep the labeled placeholder from v2 in a framed slot; it will be the first real photo dropped into the system.

## Step 14c: Home page restructure

New order (investors first):

1. Hero (unchanged, v2 motion).
2. Stats band.
3. Client logos.
4. Selected work + deck preview (replaces the text-only "Recent projects" row): left, Climate A&R and Data Centers cards; right, a scroll-driven fan/stack of 5-7 real slide thumbnails from `decks.json` (reuse the viewer's WebP assets; slide 1 on top). Clicking the stack opens Our Work at `?slide=1`. Static stack under reduced motion. No client descriptors; confidentiality rule unchanged.
5. What we do, no longer three equal columns: one oversized statement line ("Three parts to every engagement" or the existing statement copy) with the three items in a narrow rail beside it.
6. How it works (existing process list).
7. Expert insights composite band (14b).
8. Members: a tight headshot mosaic (all members with photos from `team.json`, no names on the tiles, grayscale-to-color on hover, monogram tiles kept in the same grid) above placements as a horizontal-scroll strip grouped Banking / Consulting / Investing. Link to About.
9. Investor / student CTA (unchanged).

The mosaic reads `team.json`; adding or removing a member updates it automatically. Lazy-load the tiles.

## Step 14d: Pacing

* Reveals: 400-500 ms, trigger at ~85% viewport, stagger children by 60-80 ms, start from at least 0.6 opacity plus a small translate (or use the clip wipe). No element may still be mid-fade once it is fully in view.
* Cut section vertical padding by about a third (target ~100-160px desktop).
* No more than two consecutive sections may share the eyebrow / heading / 3-column layout on any page.

## Step 14e: QA

Same as BRIEF-V2 Step 13, plus:

* Screenshot every page at 1440px and 390px; confirm no feathered image edges, no blank viewport-height gaps, no element at partial opacity once in view.
* Confirm all photos share the grade (side-by-side contact sheet in the PR description).
* Confidentiality grep again (the deck preview adds alt text).
* Lighthouse mobile >= 90 with the mosaic and deck stack on home.

## Open items for Cooper (answered 2026-11-28)

1. Replace or keep "2 active projects" in the stats band. Candidates: member count, average deck length, years since founding (Fall 2023). Supply the exact figure; nothing is invented.
   **Answer:** keep it, but remove the # of project leads and research leads, say rather 20+ analysts. ALSO, include an average deck length of 72 pages, and over 15 projects completed.
2. **Answer:** Group photos have been uploaded to HEADSHOTS/, including Group 1, Group 2, board, and new analyst class.
3. Boston/Tufts replacement for the removed Manhattan image. (open)

## Resume prompt (Steps 14a-14e)

```
Continue the TCRG website build in this repo. Read PROGRESS.md first, then only the
sections of docs/BRIEF.md, docs/BRIEF-V2.md and docs/BRIEF-V3.md needed for the next
unchecked step (V3 wins on conflicts, then V2). Do that one step only, following the
session protocol: update PROGRESS.md, commit, push, tell me "Step N done, safe to
clear," and stop.
```
