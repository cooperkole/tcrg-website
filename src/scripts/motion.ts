// Motion system (Step 11). Loaded by Base.astro only when prefers-reduced-motion is
// not set, as a separate chunk, so reduced-motion visitors download none of it.
// Everything here is enhancement: the HTML is complete and readable without it.
//
// Per page (initial load and every ClientRouter navigation):
//   Lenis smooth wheel scrolling (touch stays native), driven by the GSAP ticker
//   hero: slow scale + parallax, masked line-by-line headline (first load only;
//         on later navigations the heading morphs via transition:name instead)
//   reveals: short staggered fades, triggered early
//   stats: count-up to the exact final value
//   statement band: words fill in as it scrolls through
//   photo bands: gentle parallax
//   placements strip: pinned horizontal scroll on wide screens
//   timelines ([data-tl]): analyst week + engagement process pin and fill with
//         scroll on wide screens, light step by step on narrow; steppers draw in
//   CTAs: magnetic buttons (fine pointers only)
// All of it is torn down on astro:before-swap.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const done = new WeakSet<HTMLElement>();

// Number of rendered lines in el, from the y positions of its text boxes.
function lineCount(el: HTMLElement): number {
  const r = document.createRange();
  r.selectNodeContents(el);
  return new Set([...r.getClientRects()].filter((b) => b.width > 0).map((b) => Math.round(b.top))).size;
}

// True if wrapping each word in its own element (as SplitText does) would change
// how many lines el wraps to. Measured on an offscreen clone, so nothing shifts.
function splitChangesLines(el: HTMLElement): boolean {
  const words = (el.textContent ?? '').trim().split(/\s+/);
  const clone = el.cloneNode(false) as HTMLElement;
  clone.removeAttribute('data-astro-transition-scope');
  clone.style.cssText = `position:absolute;left:0;top:0;width:${el.clientWidth}px;visibility:hidden;pointer-events:none`;
  clone.innerHTML = words.map((w) => `<div style="display:inline-block">${w.replace(/</g, '&lt;')}</div>`).join(' ');
  el.parentElement!.appendChild(clone);
  const split = new Set([...clone.children].map((d) => (d as HTMLElement).offsetTop)).size;
  clone.remove();
  return split !== lineCount(el);
}
let teardown: (() => void) | null = null;

function init() {
  const body = document.body;
  if (done.has(body)) return;
  done.add(body);
  teardown?.();

  const root = document.documentElement;
  const intro = root.classList.contains('motion-intro');

  // ---- Smooth scroll ----
  const lenis = new Lenis({ autoRaf: false, prevent: (n) => !!n.closest?.('[data-deck]') });
  const raf = (t: number) => lenis.raf(t * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  // The deck viewer's iOS overlay locks the page; pause Lenis while it is open.
  let locked = false;
  const lockObs = new MutationObserver(() => {
    const l = root.classList.contains('deck-lock');
    if (l !== locked) { locked = l; if (l) lenis.stop(); else lenis.start(); }
  });
  lockObs.observe(root, { attributes: true, attributeFilter: ['class'] });

  // #hash links (e.g. home deck stack -> /work/?slide=1#deck): the browser's smooth anchor
  // scroll starts before this chunk loads and Lenis cancels it a few px in, leaving the page
  // at the top. Jump to the target now and after each load-time refresh (pin spacers move it),
  // until the visitor scrolls on their own. Offset = html scroll-padding-top (fixed header).
  const hashEl = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  let userMoved = false;
  const moved = () => { userMoved = true; };
  const moveEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
  if (hashEl) moveEvents.forEach((e) => window.addEventListener(e, moved, { passive: true, once: true }));
  const toHash = () => {
    if (!hashEl || userMoved) return;
    const pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    lenis.scrollTo(hashEl, { immediate: true, force: true, offset: -pad });
  };

  const mm = gsap.matchMedia();
  const vh = window.innerHeight;
  const belowFold = (el: Element) => el.getBoundingClientRect().top > vh * 0.95;

  // `all` keeps the callback running on touch phones, where no other condition matches
  // (gsap.matchMedia only runs a conditions callback when at least one matches).
  mm.add({ all: 'all', wide: '(min-width: 900px)', rail: '(min-width: 1000px)', fine: '(hover: hover) and (pointer: fine)' }, (c) => {
    const { wide, rail, fine } = c.conditions as { wide: boolean; rail: boolean; fine: boolean };
    const undo: (() => void)[] = [];

    // ---- Hero ----
    const hero = document.querySelector<HTMLElement>('.hero');
    if (hero) {
      const media = hero.querySelector('.hero-media');
      const pic = hero.querySelector('.hero-media picture');
      if (pic) gsap.fromTo(pic, { scale: 1.08 }, { scale: 1, duration: 2.6, ease: 'power2.out' });
      if (media) gsap.to(media, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      if (intro) {
        const h1 = hero.querySelector<HTMLElement>('h1');
        const rest = hero.querySelectorAll('.hero-title, .eyebrow, .hero-sub');
        // Wrapping words in elements (needed for the line split) changes text shaping
        // slightly; at some widths a line that just fits stops fitting, the split h1
        // gains a line and the hero shifts (CLS). Then use a plain fade instead.
        if (h1 && splitChangesLines(h1)) {
          gsap.set(h1, { visibility: 'visible' });
          gsap.from(h1, { opacity: 0, y: 16, duration: 0.9, ease: 'power3.out', delay: 0.1, clearProps: 'opacity,transform' });
        } else if (h1) {
          SplitText.create(h1, {
            type: 'lines', mask: 'lines', autoSplit: true, linesClass: 'split-line',
            onSplit: (self) => {
              gsap.set(h1, { visibility: 'visible' });
              return gsap.from(self.lines, { yPercent: 105, duration: 0.9, stagger: 0.11, ease: 'power3.out', delay: 0.1 });
            },
          });
        }
        gsap.fromTo(rest, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.55, stagger: 0.12, clearProps: 'transform' });
      }
    }

    // ---- Stats count-up (exact final text; screen readers get the real value) ----
    document.querySelectorAll<HTMLElement>('.stat dd, [data-countup]').forEach((dd) => {
      const final = (dd.dataset.final ??= dd.textContent?.trim() ?? '');
      const m = final.match(/^(\D*)(\d[\d,]*)(.*)$/);
      if (!m || !belowFold(dd)) return;
      const [, pre, num, post] = m;
      const target = Number(num.replace(/,/g, ''));
      const shown = document.createElement('span');
      shown.setAttribute('aria-hidden', 'true');
      shown.textContent = `${pre}0${post}`;
      const real = document.createElement('span');
      real.className = 'visually-hidden';
      real.textContent = final;
      dd.replaceChildren(real, shown);
      const o = { v: 0 };
      gsap.to(o, {
        v: target, duration: 1.4, ease: 'power2.out',
        scrollTrigger: { trigger: dd, start: 'top 90%', once: true },
        onUpdate: () => { shown.textContent = `${pre}${Math.round(o.v).toLocaleString('en-US')}${post}`; },
        onComplete: () => { shown.textContent = final; },
      });
      undo.push(() => dd.replaceChildren(final));
    });

    // ---- Statement band: words fill in as it passes ----
    document.querySelectorAll<HTMLElement>('[data-statement]').forEach((el) => {
      // aria 'none': the words stay real text (aria-label is not allowed on <p>).
      // Start at 0.6 (Step 14d floor; also keeps 3:1 contrast). Finishes by the time the
      // statement's bottom reaches the bottom of the viewport (fully in view = fully filled).
      SplitText.create(el, {
        type: 'words', autoSplit: true, aria: 'none',
        onSplit: (self) => gsap.fromTo(self.words, { opacity: 0.6 }, {
          opacity: 1, stagger: 0.08, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 95%', end: 'bottom bottom', scrub: true },
        }),
      });
    });

    // ---- Home deck stack (Step 14c): slides fan out from a tight stack as it scrolls in ----
    // CSS default is the fanned state (--fan: 1), so reduced motion gets a static stack.
    document.querySelectorAll<HTMLElement>('[data-deck-stack] .deck-stack-cards').forEach((cards) => {
      if (!belowFold(cards)) return;
      gsap.fromTo(cards, { '--fan': 0.12 }, {
        '--fan': 1, ease: 'none',
        scrollTrigger: { trigger: cards, start: 'top 90%', end: 'center 55%', scrub: 0.5 },
      });
      undo.push(() => gsap.set(cards, { clearProps: '--fan' }));
    });

    // ---- Photo bands: slow parallax inside the frame ----
    document.querySelectorAll<HTMLElement>('.photo-band').forEach((band) => {
      const img = band.querySelector('img');
      if (!img) return;
      gsap.fromTo(img, { yPercent: -6, scale: 1.12 }, {
        yPercent: 6, scale: 1.12, ease: 'none',
        scrollTrigger: { trigger: band, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });

    // ---- Editorial images (Step 14a): scroll-linked clip wipe + small in-frame parallax ----
    // The frame opens from a slight inset to its full edges as it scrolls in (finished by
    // the time its top reaches 60% of the viewport, so nothing is still clipped once the
    // reader is looking at it). The photo drifts at most 4% each way inside the frame
    // (scale 1.08 covers it). No opacity: the image is never faded from 0.
    document.querySelectorAll<HTMLElement>('[data-ed-img] .ed-img-frame').forEach((frame) => {
      const pic = frame.querySelector('picture');
      if (belowFold(frame)) {
        gsap.fromTo(frame, { clipPath: 'inset(9% 7% 9% 7%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.out',
          scrollTrigger: { trigger: frame, start: 'top 95%', end: 'top 60%', scrub: 0.4 },
        });
      }
      if (pic) {
        gsap.fromTo(pic, { yPercent: -4, scale: 1.08 }, {
          yPercent: 4, scale: 1.08, ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }
    });
    undo.push(() => document.querySelectorAll<HTMLElement>('[data-ed-img] .ed-img-frame, [data-ed-img] picture').forEach((el) => gsap.set(el, { clearProps: 'all' })));

    // ---- Deck contents: the deck pins, only the section list scrolls (Cooper 2026-11-29) ----
    // When the bottom of the contents window reaches the bottom of the screen, the whole deck
    // (slideshow, thumbnails, "About this deck") holds still while page scroll moves the list
    // up inside its window; its top edge fades, so items slide under the slideshow (desktop)
    // or "About this deck" (phone). Unpins once the last section is in view.
    document.querySelectorAll<HTMLElement>('[data-toc-window]').forEach((win) => {
      const deck = win.closest<HTMLElement>('[data-deck]');
      const list = win.querySelector<HTMLElement>('.deck-sections');
      if (!deck || !list) return;
      const size = () => {
        win.classList.remove('is-toc-pinned');
        const full = list.offsetHeight;
        // Desktop: About sits beside the list. Phone: About is above it and must stay fully
        // visible under the header while pinned, so the window takes the room left below it.
        let h = window.innerHeight * 0.5;
        if (!wide) {
          const about = win.previousElementSibling as HTMLElement | null;
          const header = document.querySelector<HTMLElement>('.site-header, header')?.offsetHeight ?? 64;
          const gap = parseFloat(getComputedStyle(win.parentElement!).rowGap) || 32;
          h = window.innerHeight - 24 - header - 16 - (about ? about.offsetHeight + gap : 0);
          h = Math.max(window.innerHeight * 0.28, h);
        }
        h = Math.round(Math.min(full, h));
        win.style.setProperty('--toc-h', `${h}px`);
        win.classList.add('is-toc-pinned');
        return full - h;
      };
      let dist = size();
      if (dist < 40) { win.classList.remove('is-toc-pinned'); return; }
      const onRefreshInit = () => { dist = size(); };
      ScrollTrigger.addEventListener('refreshInit', onRefreshInit);
      const fade = (p: number) => win.style.setProperty('--toc-fade', `${Math.min(1, p * 10) * 4}rem`);
      const tween = gsap.to(list, {
        y: () => -dist,
        ease: 'none',
        scrollTrigger: {
          trigger: win,
          start: 'bottom bottom-=24',
          end: () => `+=${dist}`,
          pin: deck,
          refreshPriority: -1, // after the process pin above it, which shifts where this starts
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => fade(self.progress),
          onRefresh: (self) => fade(self.progress),
        },
      });
      // Tabbing to a section link hidden in the window: scroll the page to where that link shows
      // (the window itself never scrolls; undo any scrollTop the browser applies on focus).
      const onFocus = (e: FocusEvent) => {
        const st = tween.scrollTrigger;
        const li = (e.target as Element).closest('li');
        if (!st || !li) return;
        win.scrollTop = 0;
        const at = Math.min(dist, Math.max(0, li.offsetTop - win.clientHeight / 3));
        lenis.scrollTo(st.start + at, { immediate: true, force: true });
      };
      list.addEventListener('focusin', onFocus);
      undo.push(() => {
        ScrollTrigger.removeEventListener('refreshInit', onRefreshInit);
        list.removeEventListener('focusin', onFocus);
        win.classList.remove('is-toc-pinned');
        win.style.removeProperty('--toc-h');
        win.style.removeProperty('--toc-fade');
      });
    });

    // ---- Placements: pinned horizontal scroll on wide screens ----
    if (wide) {
      document.querySelectorAll<HTMLElement>('[data-hstrip]').forEach((strip) => {
        const track = strip.querySelector<HTMLElement>('.hstrip-track');
        const section = strip.closest<HTMLElement>('section');
        if (!track || !section) return;
        const dist = () => Math.max(0, track.scrollWidth - strip.clientWidth);
        if (dist() < 40) return;
        strip.classList.add('is-pinned');
        gsap.to(track, {
          x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.5, invalidateOnRefresh: true, anticipatePin: 1 },
        });
        undo.push(() => strip.classList.remove('is-pinned'));
      });
    }

    // ---- Timelines (Step 12) ----
    // Steps are lit and rails drawn in the static HTML; .tl-anim switches on the
    // dimmed start state, and every path below lights them again.
    const header = () => document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0;
    const pinStart = (el: HTMLElement) => () => (el.offsetHeight + header() < window.innerHeight ? 'center center' : `top ${header()}px`);
    const animated: HTMLElement[] = [];
    const arm = (el: HTMLElement) => { el.classList.add('tl-anim'); animated.push(el); };
    // Scrubbed: one tween drives --fill on the rail; onUpdate lights steps whose
    // threshold (0..1 of progress) has been reached; the latest is "current".
    function scrubPinned(pinEl: HTMLElement, fillEl: HTMLElement, steps: HTMLElement[][], at: number[], length: number, extra?: (p: number) => void) {
      arm(pinEl);
      const set = (p: number) => {
        let cur = -1;
        at.forEach((t, i) => { const on = p >= t; if (on) cur = i; steps[i].forEach((n) => n.classList.toggle('is-lit', on)); });
        steps.forEach((g, i) => g.forEach((n) => n.classList.toggle('is-current', i === cur)));
        extra?.(p);
      };
      set(0);
      gsap.fromTo(fillEl, { '--fill': 0 }, {
        '--fill': 1, ease: 'none',
        scrollTrigger: {
          trigger: pinEl, start: pinStart(pinEl), end: () => `+=${window.innerHeight * length}`,
          pin: true, scrub: 0.5, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (st) => set(st.progress),
        },
      });
    }
    // Narrow: the vertical rail fills as the list passes; each step lights on its own.
    function scrubVertical(list: HTMLElement) {
      if (!belowFold(list)) return;
      arm(list);
      gsap.fromTo(list, { '--fill': 0 }, { '--fill': 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 72%', end: 'bottom 72%', scrub: 0.4 } });
      list.querySelectorAll<HTMLElement>(':scope > .tl-item').forEach((li) => {
        ScrollTrigger.create({ trigger: li, start: 'top 74%', end: 'max', toggleClass: { targets: li, className: 'is-lit' } });
      });
    }

    // Analyst week: 0..1 progress maps onto Tue (0) .. next Tue (7); the
    // last stretch of scroll lights the loop back to Tuesday.
    document.querySelectorAll<HTMLElement>('[data-tl="week"]').forEach((week) => {
      const cards = week.querySelector<HTMLElement>('.week-cards');
      if (!cards) return;
      if (!wide) { scrubVertical(cards); return; }
      const fill = week.querySelector<HTMLElement>('.week-line .tl-fill');
      const marks = [...week.querySelectorAll<HTMLElement>('.week-mark')];
      const items = [...cards.querySelectorAll<HTMLElement>(':scope > .tl-item')];
      const loop = week.querySelector<HTMLElement>('.week-loop');
      if (!fill || marks.length !== items.length) return;
      const span = 7.6; // days of scroll: 7 for the week, the rest for the loop
      // point phases (meetings) hold the spotlight for ~0.6 day before the stretch that follows
      const data = (() => { try { return JSON.parse(week.dataset.phases ?? '[]') as { from: number; to: number }[]; } catch { return []; } })();
      const at = items.map((_, i) => {
        const p = data[i]; const prev = data[i - 1];
        const day = p ? (prev && prev.from === prev.to && p.from === prev.from ? p.from + 0.6 : p.from) : i * 2;
        return day / span;
      });
      const groups = items.map((it, i) => [it, marks[i]]);
      // The fill tween runs over the whole scrub; scale its 0..1 so it reaches the end on Tuesday.
      fill.style.setProperty('--fill', '0');
      scrubPinned(week, week, groups, at, 1.8, (p) => {
        fill.style.setProperty('--fill', String(Math.min(1, (p * span) / 7)));
        loop?.classList.toggle('is-lit', p * span >= 7.15);
      });
      undo.push(() => fill.style.removeProperty('--fill'));
    });

    // Engagement process: pinned with a drawn connector on wide screens.
    document.querySelectorAll<HTMLElement>('[data-tl="process"]').forEach((pinEl) => {
      const list = pinEl.querySelector<HTMLElement>('.process');
      if (!list) return;
      if (!rail) { scrubVertical(list); return; }
      const items = [...list.querySelectorAll<HTMLElement>(':scope > .tl-item')];
      const n = items.length;
      const at = items.map((_, i) => (i / n) * 0.92);
      // The weekly bracket draws open as its first step lights; its arrow turns through the weekly steps.
      const wrap = pinEl.querySelector<HTMLElement>('.process-wrap');
      const first = items.findIndex((it) => it.classList.contains('is-weekly'));
      const last = items.map((it) => it.classList.contains('is-weekly')).lastIndexOf(true);
      const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
      const loopAt = (p: number) => {
        if (!wrap || first < 0) return;
        const start = at[first], end = at[last + 1] ?? 1;
        wrap.style.setProperty('--loop', String(clamp01((p - start + 0.02) / 0.08)));
        wrap.style.setProperty('--spin', String(2 * clamp01((p - start) / (end - start))));
      };
      scrubPinned(pinEl, list, items.map((it) => [it]), at, 1.6, loopAt);
      undo.push(() => { wrap?.style.removeProperty('--loop'); wrap?.style.removeProperty('--spin'); });
    });

    // Steppers (recruiting, origin): rail draws, steps light in sequence, once.
    document.querySelectorAll<HTMLElement>('[data-tl="stepper"]').forEach((list) => {
      if (!belowFold(list)) return;
      arm(list);
      const items = [...list.querySelectorAll<HTMLElement>(':scope > .tl-item')];
      const d = 1.1;
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(list, { '--fill': 0 }, { '--fill': 1, duration: d, ease: 'power2.inOut' }, 0);
      items.forEach((li, i) => tl.call(() => li.classList.add('is-lit'), [], items.length > 1 ? (i / (items.length - 1)) * d : 0));
      ScrollTrigger.create({ trigger: list, start: 'top 85%', once: true, onEnter: () => tl.play() });
    });
    undo.push(() => animated.forEach((el) => {
      el.classList.remove('tl-anim');
      el.querySelectorAll('.is-lit, .is-current').forEach((n) => n.classList.remove('is-lit', 'is-current'));
      el.style.removeProperty('--fill');
    }));

    // ---- Reveals: short, staggered, early (Step 14d) ----
    const groups = '.pillars, .mosaic, .people, .placements, .work-cards, .process-mini, .placement-teaser, .ctas, .split, .faq';
    document.querySelectorAll<HTMLElement>('main section:not(.hero):not(.statement-band) > .container').forEach((box) => {
      if (!belowFold(box)) return;
      const items: Element[] = [];
      for (const child of box.children) {
        if (child.matches('[data-tl]')) continue; // timelines animate themselves
        if (child.matches('[data-ed-img]')) continue; // images use the clip wipe, never a fade
        if (child.querySelector('[data-ed-img]')) { // e.g. .group-photos: reveal only the non-image parts
          items.push(...[...child.children].filter((c) => !c.matches('[data-ed-img]')));
          continue;
        }
        collect(child, 0);
      }
      // A wrapper revealed as one item waits for its top to reach 85%, so a short heading at its
      // top would sit at 0.6 while fully in view (.member-group, .work-deck-text, .academy,
      // .placement-col): split plain DIV and UL wrappers taller than 15% of the viewport into their
      // parts (lists too), inside reveal groups as well (3 levels). Cards (article, li) stay whole.
      function collect(el: Element, depth: number) {
        if (el.matches('[data-tl], [data-ed-img], [data-static]')) return;
        if (el.matches(groups)) { for (const c of el.children) collect(c, depth + 1); return; }
        if (depth < 3 && (el.tagName === 'DIV' || el.tagName === 'UL') && el.children.length > 1 && (el as HTMLElement).offsetHeight > vh * 0.15) {
          for (const c of el.children) collect(c, depth + 1);
          return;
        }
        items.push(el);
      }
      reveal(items, box);
    });
    // Step 14d pacing: each item fires on its own at 85% of the viewport, 450ms, 70ms
    // stagger within a batch (capped at 350ms total), from 0.6 opacity + 14px (never from 0). Items entering together
    // are batched, so nothing is still mid-fade once it is fully in view.
    function reveal(items: ArrayLike<Element>, trigger: Element) {
      const below = [...items].filter((el) => belowFold(el));
      if (!below.length || !belowFold(trigger)) return;
      // opacity, not autoAlpha: visibility:hidden would drop not-yet-revealed
      // content from the accessibility tree (screen readers, heading navigation).
      gsap.set(below, { opacity: 0.6, y: 14 });
      const done = new Set<Element>();
      const show = (batch: Element[]) => {
        const fresh = batch.filter((el) => !done.has(el));
        if (!fresh.length) return;
        fresh.forEach((el) => done.add(el));
        gsap.to(fresh, {
          opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', overwrite: true,
          stagger: { amount: Math.min(0.35, (fresh.length - 1) * 0.07) }, // big grids (mosaic) stay quick
          clearProps: 'transform,opacity',
        });
      };
      ScrollTrigger.batch(below, {
        // 85% of the viewport, or as soon as a short item is wholly on screen if that is earlier
        // (an item low on screen must not sit at 0.6 while fully in view).
        start: (self: ScrollTrigger) => `top ${Math.max(85, 100 - ((self.trigger as HTMLElement).offsetHeight / window.innerHeight) * 100)}%`,
        once: true,
        onEnter: (batch) => show(batch),
      });
      // Scroll restoration, a #hash jump or a fast fling can carry an item past its whole
      // trigger range before it is measured: onEnter never fires and it would stay at 0.6.
      // Reveal anything still pending whose top is already above the 85% line.
      const sweep = () => show(below.filter((el) => el.getBoundingClientRect().top < window.innerHeight * 0.85));
      ScrollTrigger.addEventListener('refresh', sweep);
      ScrollTrigger.addEventListener('scrollEnd', sweep);
      undo.push(() => { ScrollTrigger.removeEventListener('refresh', sweep); ScrollTrigger.removeEventListener('scrollEnd', sweep); });
      undo.push(() => gsap.set(below, { clearProps: 'transform,opacity' }));
    }

    // ---- Magnetic CTAs ----
    if (fine) {
      document.querySelectorAll<HTMLElement>('.button').forEach((b) => {
        const x = gsap.quickTo(b, 'x', { duration: 0.35, ease: 'power3.out' });
        const y = gsap.quickTo(b, 'y', { duration: 0.35, ease: 'power3.out' });
        const move = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          x((e.clientX - r.left - r.width / 2) * 0.22);
          y((e.clientY - r.top - r.height / 2) * 0.3);
        };
        const leave = () => { x(0); y(0); };
        b.addEventListener('pointermove', move);
        b.addEventListener('pointerleave', leave);
        undo.push(() => { b.removeEventListener('pointermove', move); b.removeEventListener('pointerleave', leave); gsap.set(b, { clearProps: 'transform' }); });
      });
    }
    return () => undo.forEach((f) => f());
  });
  // Hero text is hidden by CSS until now (see Base.astro); inline styles have taken over.
  root.classList.remove('motion-intro');

  // Images and fonts change layout after load; re-measure triggers once they settle.
  const refresh = () => ScrollTrigger.refresh();
  ScrollTrigger.addEventListener('refresh', toHash);
  toHash();
  window.addEventListener('load', refresh, { once: true });
  document.fonts?.ready.then(refresh);

  teardown = () => {
    mm.revert();
    lockObs.disconnect();
    gsap.ticker.remove(raf);
    lenis.destroy();
    moveEvents.forEach((e) => window.removeEventListener(e, moved));
    ScrollTrigger.removeEventListener('refresh', toHash);
    window.removeEventListener('load', refresh);
    teardown = null;
  };
}

document.addEventListener('astro:page-load', init);
document.addEventListener('astro:before-swap', () => teardown?.());
// This chunk is imported lazily, usually after the first astro:page-load has fired.
if (document.readyState !== 'loading') init();
else document.addEventListener('DOMContentLoaded', init, { once: true });
