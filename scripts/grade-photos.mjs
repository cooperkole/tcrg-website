// Step 14a: grade every editorial photo into the site palette, at build time, with sharp.
// Originals live in source/photos/ and source/group-photos/ (never edited); graded JPGs are
// written to src/assets/photos/ and src/assets/group-photos/, which the site imports.
//
// The grade: partial desaturation, then a duotone mapped from luminance (Ink #0E1A2B in the
// shadows, Ivory #F7F4EE in the highlights) mixed over the photo. "place" photos take the
// full grade; "people" (group) photos stay in colour (CSS grayscale, colour on hover). Same curve for every place photo,
// so the set reads as one.
//
// Run: node scripts/grade-photos.mjs   (re-run after adding or replacing a source photo)
import sharp from 'sharp';
import { readdirSync, mkdirSync, copyFileSync } from 'node:fs';
import { join, parse } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const SHADOW = [0x0e, 0x1a, 0x2b]; // Ink
const MID = [0x5a, 0x6b, 0x80]; // slate between ink and ivory, keeps midtones cool
const HIGHLIGHT = [0xf7, 0xf4, 0xee]; // Ivory

const STRENGTH = {
  // keep: copied untouched (the home hero keeps its own v2 treatment)
  place: { mix: 0.62, sat: 0.35, maxWidth: 2400 },
  // people (group photos): kept in full colour, only resized. The site shows them in
  // grayscale with CSS and brings the colour back on hover (Cooper, 2026-11-28), like headshots.
  people: { color: true, maxWidth: 2400 },
};

// File name -> treatment. Anything not listed in source/photos/ gets "place".
const KEEP = new Set(['boston-skyline-harbor-dusk.jpg']);
// Full colour, only resized: the Work hero industry collage is meant to stand out from the
// graded set in vivid colour (Cooper, 2026-11-29).
const VIVID = new Set(['industry-data-center-aisle.jpg', 'industry-chips.webp', 'industry-renewables.jpg', 'industry-hydrogen.webp', 'industry-pharma.jpg', 'industry-energy.jpg', 'industry-chemical-logistics.jpg', 'industry-stadium.jpg']);

const sets = [
  { from: 'source/photos', to: 'src/assets/photos', kind: 'place' },
  { from: 'source/group-photos', to: 'src/assets/group-photos', kind: 'people' },
];

const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

function duotone(l) {
  // three-stop ramp ink -> slate -> ivory, with a gentle S-curve for contrast
  const t = smooth(Math.min(1, Math.max(0, l)));
  if (t < 0.5) {
    const u = t / 0.5;
    return [0, 1, 2].map((i) => lerp(SHADOW[i], MID[i], u));
  }
  const u = (t - 0.5) / 0.5;
  return [0, 1, 2].map((i) => lerp(MID[i], HIGHLIGHT[i], u));
}

async function grade(input, output, { mix, sat, maxWidth, color }) {
  if (color) {
    const info = await sharp(input).rotate().resize({ width: maxWidth, withoutEnlargement: true })
      .toColourspace('srgb').jpeg({ quality: 86, mozjpeg: true }).toFile(output);
    return `${info.width}x${info.height}`;
  }
  const { data, info } = await sharp(input)
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .removeAlpha()
    .toColourspace('srgb')
    .raw()
    .toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(data.length);
  for (let p = 0; p < data.length; p += 3) {
    const r = data[p], g = data[p + 1], b = data[p + 2];
    const l = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    const grey = l * 255;
    const d = duotone(l);
    const src = [r, g, b];
    for (let i = 0; i < 3; i++) {
      const desat = lerp(grey, src[i], sat);
      out[p + i] = Math.round(lerp(desat, d[i], mix));
    }
  }
  await sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(output);
  return `${info.width}x${info.height}`;
}

for (const set of sets) {
  const from = join(root, set.from);
  const to = join(root, set.to);
  mkdirSync(to, { recursive: true });
  let files = [];
  try { files = readdirSync(from).filter((f) => /\.(jpe?g|png|webp|avif|tiff?)$/i.test(f)); } catch { continue; }
  for (const f of files) {
    const out = join(to, `${parse(f).name}.jpg`);
    if (KEEP.has(f)) {
      copyFileSync(join(from, f), out);
      console.log(`kept   ${f}`);
      continue;
    }
    const kind = VIVID.has(f) ? 'vivid' : set.kind;
    const size = await grade(join(from, f), out, VIVID.has(f) ? STRENGTH.people : STRENGTH[set.kind]);
    console.log(`graded ${f} (${kind}, ${size})`);
  }
}
