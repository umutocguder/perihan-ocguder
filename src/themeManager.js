/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

export const THEME_KEY = 'perihan_theme_preference';
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark'
};

/**
 * Safe localStorage getter that works in Node and Browser environments.
 * @param {Storage} [customStorage]
 * @returns {Storage|null}
 */
export function getStorage(customStorage) {
  if (customStorage) return customStorage;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // LocalStorage might be disabled or restricted in privacy mode
  }
  return null;
}

/**
 * Gets stored theme preference from localStorage.
 * @param {Storage} [storage]
 * @returns {string|null} 'light', 'dark', or null if not explicitly set
 */
export function getStoredTheme(storage) {
  const store = getStorage(storage);
  if (!store) return null;
  try {
    const val = store.getItem(THEME_KEY);
    return val === THEMES.DARK || val === THEMES.LIGHT ? val : null;
  } catch {
    return null;
  }
}

/**
 * Determines system preferred color scheme using matchMedia.
 * @param {Function} [matchMediaFn]
 * @returns {string} 'dark' or 'light'
 */
export function getSystemTheme(matchMediaFn) {
  try {
    const matcher = matchMediaFn || (typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia.bind(window) : null);
    if (typeof matcher === 'function') {
      const query = matcher('(prefers-color-scheme: dark)');
      return query && query.matches ? THEMES.DARK : THEMES.LIGHT;
    }
  } catch {
    // Ignore matchMedia error
  }
  return THEMES.LIGHT;
}

/**
 * Gets currently effective theme (stored preference or system theme fallback).
 * @param {Storage} [storage]
 * @param {Function} [matchMediaFn]
 * @returns {string} 'dark' or 'light'
 */
export function getEffectiveTheme(storage, matchMediaFn) {
  const stored = getStoredTheme(storage);
  if (stored) return stored;
  return getSystemTheme(matchMediaFn);
}

/**
 * Applies theme to DOM root element and persists to storage.
 * @param {string} theme 'dark' or 'light'
 * @param {Object} [options]
 * @param {Storage} [options.storage]
 * @param {HTMLElement} [options.rootElement]
 * @returns {string} Applied theme
 */
export function applyTheme(theme, options = {}) {
  const targetTheme = theme === THEMES.DARK ? THEMES.DARK : THEMES.LIGHT;
  const store = getStorage(options.storage);

  if (store) {
    try {
      store.setItem(THEME_KEY, targetTheme);
    } catch {
      // Storage quota or restriction
    }
  }

  const root = options.rootElement || (typeof document !== 'undefined' ? document.documentElement : null);
  if (root && root.classList) {
    if (targetTheme === THEMES.DARK) {
      root.classList.add(THEMES.DARK);
    } else {
      root.classList.remove(THEMES.DARK);
    }
    if (typeof root.setAttribute === 'function') {
      root.setAttribute('data-theme', targetTheme);
    }
  }

  return targetTheme;
}

/**
 * Toggles current theme between light and dark.
 * @param {Object} [options]
 * @returns {string} New active theme ('dark' or 'light')
 */
export function toggleTheme(options = {}) {
  const current = getEffectiveTheme(options.storage, options.matchMediaFn);
  const nextTheme = current === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
  return applyTheme(nextTheme, options);
}
