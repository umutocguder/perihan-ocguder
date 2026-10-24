/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import test from 'node:test';
import assert from 'node:assert';
import {
  THEME_KEY,
  THEMES,
  getStorage,
  getStoredTheme,
  getSystemTheme,
  getEffectiveTheme,
  applyTheme,
  toggleTheme
} from '../src/themeManager.js';

function createMockStorage(initial = {}) {
  const store = { ...initial };
  return {
    getItem(key) {
      return store[key] !== undefined ? store[key] : null;
    },
    setItem(key, value) {
      store[key] = String(value);
    },
    removeItem(key) {
      delete store[key];
    },
    clear() {
      for (const k in store) delete store[k];
    },
    _raw: store
  };
}

function createMockElement(initialClasses = []) {
  const classSet = new Set(initialClasses);
  const attributes = {};
  return {
    classList: {
      add(cls) {
        classSet.add(cls);
      },
      remove(cls) {
        classSet.delete(cls);
      },
      contains(cls) {
        return classSet.has(cls);
      }
    },
    setAttribute(name, value) {
      attributes[name] = String(value);
    },
    getAttribute(name) {
      return attributes[name] || null;
    }
  };
}

test('Theme constants definition', () => {
  assert.strictEqual(THEME_KEY, 'perihan_theme_preference');
  assert.strictEqual(THEMES.LIGHT, 'light');
  assert.strictEqual(THEMES.DARK, 'dark');
});

test('getStorage helper', () => {
  const mock = createMockStorage();
  assert.strictEqual(getStorage(mock), mock);
  // In Node environment without global window.localStorage, returns null
  assert.strictEqual(getStorage(), null);
});

test('getStoredTheme reading and validation', () => {
  const storageWithDark = createMockStorage({ [THEME_KEY]: 'dark' });
  assert.strictEqual(getStoredTheme(storageWithDark), 'dark');

  const storageWithLight = createMockStorage({ [THEME_KEY]: 'light' });
  assert.strictEqual(getStoredTheme(storageWithLight), 'light');

  const storageWithInvalid = createMockStorage({ [THEME_KEY]: 'neon-pink' });
  assert.strictEqual(getStoredTheme(storageWithInvalid), null);

  const storageEmpty = createMockStorage();
  assert.strictEqual(getStoredTheme(storageEmpty), null);

  assert.strictEqual(getStoredTheme(null), null);
});

test('getSystemTheme detection with matchMedia', () => {
  const darkMedia = (query) => ({
    matches: query === '(prefers-color-scheme: dark)'
  });
  assert.strictEqual(getSystemTheme(darkMedia), 'dark');

  const lightMedia = () => ({
    matches: false
  });
  assert.strictEqual(getSystemTheme(lightMedia), 'light');

  assert.strictEqual(getSystemTheme(null), 'light');
});

test('getEffectiveTheme priority resolution', () => {
  const darkMedia = () => ({ matches: true });
  const lightMedia = () => ({ matches: false });

  // 1. Explicitly stored theme takes precedence over system media
  const storedLight = createMockStorage({ [THEME_KEY]: 'light' });
  assert.strictEqual(getEffectiveTheme(storedLight, darkMedia), 'light');

  const storedDark = createMockStorage({ [THEME_KEY]: 'dark' });
  assert.strictEqual(getEffectiveTheme(storedDark, lightMedia), 'dark');

  // 2. No stored theme falls back to system preference
  const emptyStorage = createMockStorage();
  assert.strictEqual(getEffectiveTheme(emptyStorage, darkMedia), 'dark');
  assert.strictEqual(getEffectiveTheme(emptyStorage, lightMedia), 'light');
});

test('applyTheme persists to storage and mutates root element', () => {
  const storage = createMockStorage();
  const root = createMockElement();

  // Apply dark theme
  const appliedDark = applyTheme(THEMES.DARK, { storage, rootElement: root });
  assert.strictEqual(appliedDark, 'dark');
  assert.strictEqual(storage.getItem(THEME_KEY), 'dark');
  assert.strictEqual(root.classList.contains('dark'), true);
  assert.strictEqual(root.getAttribute('data-theme'), 'dark');

  // Apply light theme
  const appliedLight = applyTheme(THEMES.LIGHT, { storage, rootElement: root });
  assert.strictEqual(appliedLight, 'light');
  assert.strictEqual(storage.getItem(THEME_KEY), 'light');
  assert.strictEqual(root.classList.contains('dark'), false);
  assert.strictEqual(root.getAttribute('data-theme'), 'light');

  // Fallback for unknown theme string -> defaults to light
  const appliedFallback = applyTheme('neon', { storage, rootElement: root });
  assert.strictEqual(appliedFallback, 'light');
  assert.strictEqual(storage.getItem(THEME_KEY), 'light');
  assert.strictEqual(root.classList.contains('dark'), false);
});

test('toggleTheme alternates between light and dark', () => {
  const storage = createMockStorage({ [THEME_KEY]: 'light' });
  const root = createMockElement();

  // light -> dark
  const next1 = toggleTheme({ storage, rootElement: root });
  assert.strictEqual(next1, 'dark');
  assert.strictEqual(storage.getItem(THEME_KEY), 'dark');
  assert.strictEqual(root.classList.contains('dark'), true);

  // dark -> light
  const next2 = toggleTheme({ storage, rootElement: root });
  assert.strictEqual(next2, 'light');
  assert.strictEqual(storage.getItem(THEME_KEY), 'light');
  assert.strictEqual(root.classList.contains('dark'), false);
});
