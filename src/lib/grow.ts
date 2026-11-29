// Expert-call count that rises on its own (Cooper 2026-11-29): +perWeek a week, so +1 every
// one or two days. Shown = value + floor(whole days since `from` x perWeek / 7). The build
// renders the value as of the build date; the inline script in StatsBand / PhotoBand
// (GROW_SCRIPT) recomputes it from the visitor's own date, so it moves between deploys.
// Reset `value` and `from` in stats.json to the real count whenever it is known.
export interface Growth { from: string; perWeek: number }
type Stat = { value: string; growth?: Growth };

const DAY = 86_400_000;
const localDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

export function grownValue(stat: Stat, now = new Date()): string {
  const g = stat.growth;
  const base = Number(stat.value);
  if (!g || !Number.isFinite(base)) return stat.value;
  const [y, m, d] = g.from.split('-').map(Number);
  const days = Math.max(0, Math.round((localDay(now) - new Date(y, m - 1, d).getTime()) / DAY));
  return String(base + Math.floor((days * g.perWeek) / 7));
}

export function growAttrs(stat: Stat): Record<string, string> {
  const g = stat.growth;
  return g ? { 'data-grow-base': stat.value, 'data-grow-from': g.from, 'data-grow-week': String(g.perWeek) } : {};
}

/** Same formula as grownValue, for an is:inline script (runs before the count-up reads the number). */
export const GROW_SCRIPT = `document.querySelectorAll('[data-grow-base]').forEach(function (el) {
  var b = Number(el.getAttribute('data-grow-base')), w = Number(el.getAttribute('data-grow-week'));
  var f = el.getAttribute('data-grow-from').split('-').map(Number);
  var t = new Date(), today = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  var days = Math.max(0, Math.round((today - new Date(f[0], f[1] - 1, f[2])) / 864e5));
  if (isFinite(b)) el.textContent = String(b + Math.floor(days * w / 7));
});`;
