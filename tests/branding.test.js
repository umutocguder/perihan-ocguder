/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const REQUIRED_BRAND_FILES = [
  'logo.svg',
  'favicon.svg',
  'favicon.ico',
  'favicon-16x16.png',
  'favicon-32x32.png',
  'favicon-96x96.png',
  'apple-touch-icon.png',
  'web-app-manifest-192x192.png',
  'web-app-manifest-512x512.png',
  'og-image.png',
  'site.webmanifest',
  'assets/icons/favicon.svg',
  'assets/icons/symbol.svg',
  'assets/icons/logo.svg',
  'public/logo.svg',
  'public/favicon.svg',
  'public/favicon.ico',
  'public/favicon-16x16.png',
  'public/favicon-32x32.png',
  'public/favicon-96x96.png',
  'public/apple-touch-icon.png',
  'public/web-app-manifest-192x192.png',
  'public/web-app-manifest-512x512.png',
  'public/og-image.png',
  'public/site.webmanifest'
];

test('All required logo, favicon, manifest, and Open Graph files exist', () => {
  for (const file of REQUIRED_BRAND_FILES) {
    assert.ok(existsSync(file), `Missing brand asset: ${file}`);
  }
});

test('Browser tab favicon matches site logo emblem identically', () => {
  const rootFavicon = readFileSync('favicon.svg', 'utf8');
  const publicFavicon = readFileSync('public/favicon.svg', 'utf8');
  const publicLogo = readFileSync('public/logo.svg', 'utf8');
  const assetFavicon = readFileSync('assets/icons/favicon.svg', 'utf8');

  assert.strictEqual(rootFavicon, publicFavicon);
  assert.strictEqual(rootFavicon, publicLogo);
  assert.strictEqual(rootFavicon, assetFavicon);
  assert.ok(rootFavicon.includes('viewBox="0 0 256 256"'), 'Favicon must be square');
  assert.ok(!rootFavicon.includes('<text'), 'Favicon emblem must not contain raw <text> elements');
});

test('HTML head links favicon set, apple-touch-icon PNG, manifest, and OG metadata', () => {
  for (const page of ['index.html', 'public/index.html']) {
    const html = readFileSync(page, 'utf8');
    assert.ok(html.includes('href="/favicon.svg"'), `${page}: missing /favicon.svg link`);
    assert.ok(html.includes('href="/favicon.ico"'), `${page}: missing /favicon.ico link`);
    assert.ok(html.includes('href="/favicon-96x96.png"'), `${page}: missing /favicon-96x96.png link`);
    assert.ok(html.includes('href="/apple-touch-icon.png"'), `${page}: missing /apple-touch-icon.png link`);
    assert.ok(html.includes('href="/site.webmanifest"'), `${page}: missing /site.webmanifest link`);
    assert.ok(html.includes('perihan-ocguder.11hopem.com/og-image.png'), `${page}: missing og-image URL`);
  }
});

test('site.webmanifest is valid JSON and references existing maskable icons', () => {
  const manifest = JSON.parse(readFileSync('public/site.webmanifest', 'utf8'));
  assert.ok(manifest.name.includes('Perihan'));
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
  for (const icon of manifest.icons) {
    const rel = icon.src.replace(/^\//, '');
    assert.ok(existsSync(`public/${rel}`), `Manifest icon missing: public/${rel}`);
  }
});
