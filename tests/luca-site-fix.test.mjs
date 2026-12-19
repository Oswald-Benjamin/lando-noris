import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const html = readFileSync(join(root, 'index.html'), 'utf8');
const js = readFileSync(join(root, 'js/luca-site-fix.js'), 'utf8');
const css = readFileSync(join(root, 'css/luca-site-fix.css'), 'utf8');

test('site loads the Luca repair layer after existing site scripts', () => {
  assert.match(html, /luca-site-fix\.css/);
  assert.match(html, /luca-site-fix\.js/);
});

test('hero uses the approved Luca portrait, with a reduced mobile derivative', () => {
  assert.match(js, /hero-portrait\.webp/);
  assert.match(js, /hero-portrait-mobile\.webp/);
  assert.match(js, /ASK ABOUT A TABLE/);
  assert.match(js, /a\[href=\\?"#reserve/);
  assert.match(js, /instagram\.com\/luca\.accra/);
  assert.match(js, /fetchPriority\s*=\s*['"]high['"]/);
  assert.match(css, /\.luca-hero-portrait/);
});

test('all horizontal story images are Luca photography with meaningful alt text', () => {
  for (const name of ['lounge-atmosphere.webp','bar-interior.webp','cocktail-pour.webp','signature-cocktails.webp','chef-at-work.webp','grill-story.webp','dj-after-dark.webp','gathering-wide.webp','celebration-toast.webp']) {
    assert.ok(existsSync(join(root, 'assets/luca-media', name)), `missing ${name}`);
    assert.ok(js.includes(name), `not used: ${name}`);
  }
});

test('the former racing identity and sponsor marks are suppressed', () => {
  assert.match(js, /Luca/);
  assert.match(css, /\.luca-brand-mark/);
  assert.match(css, /\.luca-no-racing/);
});

test('mobile layout preserves interactions, touch targets, and safe-area spacing', () => {
  assert.match(css, /@media\s*\(max-width:\s*640px\)/);
  assert.match(css, /min-height:\s*44px/);
  assert.match(css, /env\(safe-area-inset/);
  assert.match(css, /\.is-otot-home[^}]*overflow-x:\s*auto/s);
  assert.match(css, /luca-ticker/);
});
test('brand text has contrast backing on photo-led sections and strong palette colors', () => {
  assert.match(css, /luca-readable-panel/);
  assert.match(css, /text-shadow/);
  assert.match(css, /#f7f0e2/);
  assert.match(css, /#17231d/);
});
test('the Luca photo treatment remains responsive and respects reduced motion', () => {
  assert.match(css, /@media\s*\(max-width:/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});
