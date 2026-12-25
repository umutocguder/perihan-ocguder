/**
 * Created by 11Hopem
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const PAGES = ['index.html', 'legal/kvkk.html', 'legal/gizlilik.html', 'legal/yasal-bilgilendirme.html'];

for (const root of ['.', 'public']) {
  for (const page of PAGES) {
    test(`${root}/${page} shows the linked 11Hopem logo`, () => {
      const html = readFileSync(join(root, page), 'utf8');
      const link = html.match(/<a href="https:\/\/11hopem\.com"[^>]*>Created by [\s\S]*?<\/a>/)?.[0] ?? '';
      const logos = [...link.matchAll(/<img data-signature src="([^"]+)" alt="11Hopem"/g)];
      assert.ok(logos.length > 0);
      for (const [, src] of logos) assert.ok(existsSync(join(root, dirname(page), src)), src);
      const script = html.match(/<script type="module" src="([^"]*signature\.js)">/)?.[1];
      assert.ok(script && existsSync(join(root, dirname(page), script)));
    });
  }
}
