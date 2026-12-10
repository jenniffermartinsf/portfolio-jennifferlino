import type { Mode, WallpaperId } from './theme';
import type { WallpaperCss } from './theme-bootstrap';

const WALLPAPER_KEY = 'portfolio:wallpaper';
const THEME_KEY = 'portfolio:theme';
const DEFAULT: WallpaperId = 'cobre';

declare global {
  interface Window {
    __wallpapers?: WallpaperCss;
  }
}

function store(key: string, value: string | null): void {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Storage unavailable (private mode, blocked): the choice lasts for this page only.
  }
}

function syncPressed(): void {
  const current = document.documentElement.dataset.wallpaper;
  document.querySelectorAll<HTMLButtonElement>('[data-wallpaper-id]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.wallpaperId === current));
  });
}

export function applyWallpaper(id: WallpaperId): void {
  const css = window.__wallpapers;
  if (!css?.[id]) return;
  const root = document.documentElement;
  root.dataset.wallpaper = id;
  let style = document.getElementById('wallpaper-tokens');
  if (id === DEFAULT) {
    style?.remove();
  } else {
    if (!style) {
      style = document.createElement('style');
      style.id = 'wallpaper-tokens';
      document.head.appendChild(style);
    }
    style.textContent =
      `:root[data-wallpaper][data-theme=light]{${css[id].light}}` +
      `:root[data-wallpaper][data-theme=dark]{${css[id].dark}}`;
  }
  store(WALLPAPER_KEY, id === DEFAULT ? null : id);
  syncPressed();
}

const systemMode = (): Mode => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

export function applyTheme(mode: Mode | 'system'): void {
  document.documentElement.dataset.theme = mode === 'system' ? systemMode() : mode;
  store(THEME_KEY, mode === 'system' ? null : mode);
}

export function initThemeControls(): void {
  syncPressed();
  document.querySelectorAll<HTMLButtonElement>('[data-wallpaper-id]').forEach((b) => {
    b.addEventListener('click', () => applyWallpaper(b.dataset.wallpaperId as WallpaperId));
  });
  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((b) => {
    b.addEventListener('click', () => {
      applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    });
  });
  // Follow the system while the visitor hasn't picked a theme.
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(THEME_KEY);
    } catch {}
    if (!stored) document.documentElement.dataset.theme = systemMode();
  });
}
