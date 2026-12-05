/** Theme engine shared by the inline head script (layout.tsx) and ThemeToggle. */

export const THEME_STORAGE_KEY = "faropaso-theme";
export const THEME_EVENT = "faropaso-themechange";
export const THEME_COLORS = { light: "#F5F4EF", dark: "#0E100E" } as const;

export type ThemePref = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

export const THEME_ORDER: ThemePref[] = ["system", "light", "dark"];

/**
 * Runs in <head> before first paint (no flash). Resolves system / light / dark, sets
 * data-theme + data-theme-pref, syncs <meta name="theme-color"> and flags JS availability.
 * Keep dependency-free: it is inlined as a string.
 */
export const themeInitScript = `(function(){var d=document.documentElement;d.setAttribute("data-js","true");var p="system";try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");if(s==="light"||s==="dark")p=s}catch(e){}var r=p==="system"?(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):p;d.setAttribute("data-theme",r);d.setAttribute("data-theme-pref",p);var c=r==="dark"?"${THEME_COLORS.dark}":"${THEME_COLORS.light}";var m=document.querySelectorAll('meta[name="theme-color"]');for(var i=0;i<m.length;i++)m[i].setAttribute("content",c)})();`;

export function systemTheme(): ResolvedTheme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function readPref(): ThemePref {
  const v = document.documentElement.getAttribute("data-theme-pref");
  return v === "light" || v === "dark" ? v : "system";
}

/** Writes the DOM state (attributes + meta) synchronously. Safe to call inside a view transition. */
export function setThemeDom(pref: ThemePref): void {
  const resolved: ResolvedTheme = pref === "system" ? systemTheme() : pref;
  const root = document.documentElement;
  root.setAttribute("data-theme", resolved);
  root.setAttribute("data-theme-pref", pref);
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", THEME_COLORS[resolved]));
  try {
    if (pref === "system") localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, pref);
  } catch {
    /* storage unavailable: the choice lasts for this page view only */
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

type ViewTransitionDoc = Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };

/** Applies a preference with a circular clip-path reveal from `origin` (View Transitions API), or a short colour fade. */
export function applyTheme(pref: ThemePref, origin?: { x: number; y: number }): void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as ViewTransitionDoc;
  const root = document.documentElement;

  if (reduced) {
    setThemeDom(pref);
    return;
  }
  if (typeof doc.startViewTransition === "function" && origin) {
    const radius = Math.hypot(Math.max(origin.x, window.innerWidth - origin.x), Math.max(origin.y, window.innerHeight - origin.y));
    const transition = doc.startViewTransition(() => setThemeDom(pref));
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${origin.x}px ${origin.y}px)`, `circle(${radius}px at ${origin.x}px ${origin.y}px)`] },
          { duration: 500, easing: "cubic-bezier(.22, 1, .36, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {});
    return;
  }
  root.classList.add("theme-fade");
  setThemeDom(pref);
  window.setTimeout(() => root.classList.remove("theme-fade"), 200);
}
