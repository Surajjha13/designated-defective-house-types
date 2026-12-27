import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { run } from '../lib/search.js';
const data = JSON.parse(readFileSync(new URL('../data/house-types.json', import.meta.url)));

test('list sizes match the sources', () => {
  assert.equal(data.filter((t) => t.designated_england_wales).length, 24);
  assert.equal(data.filter((t) => t.designated_scotland).length, 12);
  assert.equal(data.filter((t) => t.designated_england_wales && !t.repair_scheme_1993).length, 5);
});
test('search', () => {
  assert.equal(run('Cornish houses', {}, data).rows[0].cells[0], 'Cornish Unit');
  assert.deepEqual(run('bisf', {}, data).rows[0].cells.slice(2), ['No', 'n/a', 'No']);
  assert.equal(run('orlit', {}, data).rows.length, 2);
  assert.match(run('zzz', {}, data).note, /does not mean/);
});
