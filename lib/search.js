export const columns = ['House type', 'Construction', 'England and Wales list', 'Repair scheme in 1993', 'Scotland list'];
const yes = (v) => (v ? 'Yes' : 'No');
/** Filter by name. Lists: ew, scotland or all. */
export function run(text, { list = 'all' }, data) {
  const words = text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w && !['house', 'houses', 'type'].includes(w));
  const rows = data
    .filter((r) => list === 'all' || (list === 'ew' ? r.designated_england_wales : r.designated_scotland))
    .filter((r) => words.every((w) => r.name.toLowerCase().includes(w)))
    .map((r) => ({ cells: [r.name, r.construction, yes(r.designated_england_wales), r.designated_england_wales ? yes(r.repair_scheme_1993) : 'n/a', yes(r.designated_scotland)] }));
  return { rows, note: rows.length ? `${rows.length} types` : 'No type by that name in this file. That does not mean the house is standard construction.' };
}
