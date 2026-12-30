import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
test('The project directory has 22 distinct HTTPS destinations', () => {
  const rows = read('README.md').matchAll(/\| \[Open\]\((https:\/\/[^)]+)\) \|/g);
  const links = Array.from(rows, row => new URL(row[1]).href);
  assert.equal(links.length, 22);
  assert.equal(new Set(links).size, 22);
  assert.ok(links.includes('https://tinta-docs.vercel.app/demo'));
});
test('Benchmark values agree across languages, the chart and local assets', () => {
  const svg = read('atlas.svg');
  for (const value of ['49.34','129.51']) {
    assert.ok(svg.includes('>' + value + '</text>'));
    for (const file of ['README.md','EN.md','ES.md']) {
      assert.ok(read(file).includes(file === 'ES.md' ? value.replace('.', ',') : value));
    }
  }
  for (const file of ['README.md','EN.md','ES.md']) {
    for (const [, target] of read(file).matchAll(/\]\(([^)]+)\)/g)) {
      if (!target.startsWith('https://') && !target.startsWith('#')) {
        assert.ok(existsSync(new URL('../'+target.split('#')[0],import.meta.url)),target);
      }
    }
  }
});
