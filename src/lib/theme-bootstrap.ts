import { WALLPAPERS, buildTokens, tokensToCss, type Mode, type WallpaperId } from './theme';

export type WallpaperCss = Record<WallpaperId, Record<Mode, string>>;

/** Every wallpaper × mode as a CSS declaration list, computed at build time. */
export function wallpaperCss(): WallpaperCss {
  return Object.fromEntries(
    WALLPAPERS.map((w) => [
      w.id,
      { light: tokensToCss(buildTokens(w.seed, 'light')), dark: tokensToCss(buildTokens(w.seed, 'dark')) },
    ]),
  ) as WallpaperCss;
}

/** CSS for the default wallpaper. Without JS, `prefers-color-scheme` picks the mode. */
export function defaultTokenCss(css: WallpaperCss): string {
  const { light, dark } = css[WALLPAPERS[0].id];
  return (
    `:root,:root[data-theme=light]{${light}color-scheme:light}` +
    `:root[data-theme=dark]{${dark}color-scheme:dark}` +
    `@media (prefers-color-scheme: dark){:root:not([data-theme]){${dark}color-scheme:dark}}`
  );
}

/**
 * Runs inline at the top of <head>, before any stylesheet, so the chosen wallpaper and theme
 * paint on the first frame. Storage access can throw (private mode, blocked cookies): then the
 * site falls back to copper and the system theme.
 */
export function bootstrapScript(css: WallpaperCss): string {
  return `(function(){var W=${JSON.stringify(css)};var d=document.documentElement;d.classList.add('js');window.__wallpapers=W;var w=null,m=null;try{w=localStorage.getItem('portfolio:wallpaper');m=localStorage.getItem('portfolio:theme')}catch(e){}if(!w||!W[w])w='${WALLPAPERS[0].id}';if(m!=='light'&&m!=='dark')m=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.dataset.theme=m;d.dataset.wallpaper=w;if(w!=='${WALLPAPERS[0].id}'){var s=document.createElement('style');s.id='wallpaper-tokens';s.textContent=':root[data-wallpaper][data-theme=light]{'+W[w].light+'}:root[data-wallpaper][data-theme=dark]{'+W[w].dark+'}';document.head.appendChild(s)}})();`;
}
