import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const appSource = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const htmlSource = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const faviconSource = readFileSync(new URL('../favicon.svg', import.meta.url), 'utf8');

test('imports the Lucide icon referenced by the board toolbar', () => {
  const iconImport = appSource.split("} from 'lucide-react'")[0];
  assert.ok(iconImport.includes('RotateCcw'));
  assert.ok(appSource.includes('<RotateCcw'));
});

test('declares a relative favicon asset for static hosting', () => {
  assert.ok(htmlSource.includes('href="./favicon.svg"'));
  assert.ok(faviconSource.includes('<svg'));
  assert.ok(faviconSource.includes('viewBox="0 0 64 64"'));
});
