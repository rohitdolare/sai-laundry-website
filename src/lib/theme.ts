export const THEME_STORAGE_KEY = "sai-theme";

export const themes = ["navy", "noir"] as const;

export type ThemeId = (typeof themes)[number];

export const DEFAULT_THEME: ThemeId = "navy";

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return value === "navy" || value === "noir";
}

export function applyTheme(theme: ThemeId) {
  document.documentElement.setAttribute("data-theme", theme);
}
