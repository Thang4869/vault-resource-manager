import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getThemeTokens, normalizeTheme, THEME_OPTIONS } from '../src/themes/themeTokens.js';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const appSource = read('../src/App.jsx');
const settingsSource = read('../src/components/SettingsPanel.jsx');
const providerSource = read('../src/themes/ThemeProvider.jsx');
const liquidGlassSource = read('../src/themes/liquidGlass.css');
const collectionSource = read('../src/app/hooks/useResourceCollection.js');
const cssSource = read('../src/styles/index.css');

test('provides three stable, selectable VAULT themes', () => {
  assert.deepEqual(THEME_OPTIONS.map(({ id }) => id), [
    'handcrafted-paper',
    'liquid-glass',
    'soft-minimal',
  ]);
  assert.equal(normalizeTheme('unknown-theme'), 'handcrafted-paper');
  assert.equal(normalizeTheme('liquid-glass'), 'liquid-glass');
});

test('provides complete light and dark design tokens for every theme', () => {
  for (const theme of THEME_OPTIONS) {
    for (const dark of [false, true]) {
      const tokens = getThemeTokens(theme.id, dark);
      for (const key of ['--bg-a', '--bg-b', '--glass', '--glass-strong', '--card', '--ink', '--accent', '--border', '--shadow', '--vault-backdrop', '--vault-orb-a', '--vault-orb-b']) {
        assert.equal(typeof tokens[key], 'string', `${theme.id} is missing ${key}`);
      }
    }
  }

  for (const theme of THEME_OPTIONS) {
    assert.notEqual(
      getThemeTokens(theme.id, false)['--vault-orb-a'],
      getThemeTokens(theme.id, true)['--vault-orb-a'],
      `${theme.id} should use theme-matched light and dark accents`
    );
  }
});

test('persists the selected theme with existing local preferences', () => {
  assert.match(appSource, /useState\(\(\) => normalizeTheme\(saved\?\.theme\)\)/);
  assert.match(appSource, /preferences:\s*\{[^}]*theme/);
  assert.ok(collectionSource.includes('preferences.theme'));
});

test('exposes theme selection and applies it through the theme provider', () => {
  assert.ok(settingsSource.includes('THEME_OPTIONS.map'));
  assert.ok(settingsSource.includes('onThemeChange(option.id)'));
  assert.ok(providerSource.includes('data-vault-theme={selectedTheme}'));
  assert.ok(appSource.includes('<ThemeProvider\n      theme={theme}\n      dark={dark}'));
});

test('settings panel has enter, exit, and expandable motion transitions', () => {
  assert.ok(appSource.includes('<AnimatePresence initial={false}>\n        {settingsOpen && ('));
  assert.ok(settingsSource.includes('initial={motionEnabled ? { opacity: 0, x: 24, scale: 0.975 } : false}'));
  assert.ok(settingsSource.includes('exit={motionEnabled ? { opacity: 0, x: 16, scale: 0.985 } : { opacity: 0 }}'));
  assert.ok(settingsSource.includes('<AnimatePresence initial={false}>'));
});

test('provides distinct visual surface treatments for the three themes', () => {
  assert.ok(cssSource.includes('[data-vault-theme="handcrafted-paper"]'));
  assert.ok(liquidGlassSource.includes('[data-vault-theme="liquid-glass"]'));
  assert.ok(cssSource.includes('[data-vault-theme="soft-minimal"]'));
});

test('keeps the Motion component namespace separate from the motion settings prop', () => {
  assert.ok(settingsSource.includes("import { AnimatePresence, motion as motionElement } from 'motion/react';"));
  assert.ok(settingsSource.includes('<motionElement.div'));
  assert.ok(settingsSource.includes('<motionElement.section'));
  assert.ok(settingsSource.includes('</motionElement.div>'));
  assert.ok(settingsSource.includes('</motionElement.section>'));
  assert.ok(!settingsSource.includes('<motion.div'));
  assert.ok(!settingsSource.includes('<motion.section'));
  assert.ok(!settingsSource.includes('</motion.div>'));
  assert.ok(!settingsSource.includes('</motion.section>'));
});

test('keeps Settings scrolling available without displaying a scrollbar', () => {
  assert.ok(settingsSource.includes('vault-settings-scroll'));
  assert.ok(cssSource.includes('scrollbar-width: none'));
  assert.ok(cssSource.includes('-ms-overflow-style: none'));
  assert.match(cssSource, /\.vault-settings-scroll::-webkit-scrollbar\s*\{[^}]*display:\s*none/s);
  assert.ok(settingsSource.includes('overflow-y-auto'));
  assert.ok(cssSource.includes('overscroll-behavior: contain'));
});

test('removes the extra translucent backing from Settings inner sections', () => {
  assert.equal((settingsSource.match(/background: 'var\(--glass\)'/g) || []).length, 0);
  assert.equal((settingsSource.match(/vault-settings-panel/g) || []).length, 1);
});

test('uses a dedicated, progressive Liquid Glass surface system without unsupported backdrop SVG filters', () => {
  assert.ok(providerSource.includes("import './liquidGlass.css'"));
  assert.ok(!providerSource.includes('feDisplacementMap'));
  assert.ok(!cssSource.includes('backdrop-filter: url('));
  assert.ok(liquidGlassSource.includes('backdrop-filter: blur('));
  assert.ok(liquidGlassSource.includes('.vault-resource-card::before'));
  assert.ok(liquidGlassSource.includes('.vault-resource-card::after'));
  assert.ok(liquidGlassSource.includes('color-mix'));
  assert.ok(liquidGlassSource.includes('prefers-reduced-motion'));
  assert.ok(liquidGlassSource.includes('data-vault-theme="liquid-glass"'));
});
