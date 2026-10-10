export type ThemeId =
  | "dark"
  | "white"
  | "classic"
  | "classic-light"
  | "tadoku-default"
  | "tadoku-default-light"
  | "tokyo-night"
  | "tokyo-night-light"
  | "sakura"
  | "sakura-light"
  | "coral-rose"
  | "coral-rose-light"
  | "golden-amber"
  | "golden-amber-light"
  | "desert-sand"
  | "desert-sand-light"
  | "forest-green"
  | "forest-green-light"
  | "ocean-blue"
  | "ocean-blue-light"
  | "cobalt-blue"
  | "cobalt-blue-light";

export interface ThemeTokens {
  [key: `--exs-${string}`]: string;
}

export interface PaletteInfo {
  id: string; // base palette id (e.g. "dark", "tokyo-night", "sakura")
  name: string;
  dark: { primary: string; background: string; accent: string };
  light: { primary: string; background: string; accent: string };
}

export interface ThemeInfo {
  id: ThemeId;
  name: string;
  primary: string;
  background: string;
  accent: string;
}

export const palettes: PaletteInfo[] = [
  {
    id: "dark",
    name: "Classic",
    dark: { primary: "#818cf8", background: "#1e293b", accent: "#334155" },
    light: { primary: "#4338ca", background: "#f8fafc", accent: "#e2e8f0" },
  },
  {
    id: "tokyo-night",
    name: "Tokyo Night",
    dark: { primary: "#bb9af7", background: "#1a1b26", accent: "#24283b" },
    light: { primary: "#7c4fd4", background: "#f6f6fa", accent: "#d3d0e4" },
  },
  {
    id: "sakura",
    name: "Sakura Pink",
    dark: { primary: "#ee87b8", background: "#1f1d2e", accent: "#2d2a3e" },
    light: { primary: "#b83d73", background: "#faf5f8", accent: "#ecdfe6" },
  },
  {
    id: "coral-rose",
    name: "Coral Rose",
    dark: { primary: "#e77d8f", background: "#1f1a1c", accent: "#2c2428" },
    light: { primary: "#b3485b", background: "#fbf6f7", accent: "#e8cad1" },
  },
  {
    id: "golden-amber",
    name: "Golden Amber",
    dark: { primary: "#f3b23d", background: "#1c1a17", accent: "#292520" },
    light: { primary: "#b87714", background: "#faf8f4", accent: "#dfd0b8" },
  },
  {
    id: "desert-sand",
    name: "Desert Sand",
    dark: { primary: "#d8b172", background: "#1d1b18", accent: "#2a2722" },
    light: { primary: "#9c793d", background: "#faf8f5", accent: "#dbcbb4" },
  },
  {
    id: "forest-green",
    name: "Forest Green",
    dark: { primary: "#9ece6a", background: "#1e2030", accent: "#282e44" },
    light: { primary: "#4d8225", background: "#f6f9f4", accent: "#cadcc2" },
  },
  {
    id: "ocean-blue",
    name: "Ocean Blue",
    dark: { primary: "#7aa2f7", background: "#192330", accent: "#24283b" },
    light: { primary: "#3d63c4", background: "#f5f8fc", accent: "#c6d6ee" },
  },
  {
    id: "cobalt-blue",
    name: "Cobalt Blue",
    dark: { primary: "#4e80ee", background: "#161b26", accent: "#212838" },
    light: { primary: "#2659c9", background: "#f5f7fc", accent: "#c4d3f2" },
  },
  {
    id: "tadoku-default",
    name: "Tadoku",
    dark: { primary: "#bb9af7", background: "#1b1b1b", accent: "#2a2a2a" },
    light: { primary: "#7c4fd4", background: "#f6f6f6", accent: "#d5d5d5" },
  },
];

export function isLightTheme(id: ThemeId | string): boolean {
  return id === "white" || id === "classic-light" || id.endsWith("-light");
}

export function getBaseThemeId(id: ThemeId | string): string {
  if (id === "white" || id === "classic-light" || id === "classic") return "dark";
  return id.replace(/-light$/, "");
}

export function resolveThemeId(baseId: string, mode: "dark" | "light"): ThemeId {
  const cleanBase = getBaseThemeId(baseId);
  if (mode === "dark") {
    return cleanBase as ThemeId;
  } else {
    if (cleanBase === "dark" || cleanBase === "classic") return "white";
    return `${cleanBase}-light` as ThemeId;
  }
}

export function getPalette(id: ThemeId | string): PaletteInfo {
  const base = getBaseThemeId(id);
  return palettes.find((p) => p.id === base) ?? palettes[0];
}

// Flat list for any legacy dropdown usage
export const themeList: ThemeInfo[] = palettes.map((p) => ({
  id: p.id as ThemeId,
  name: p.name,
  primary: p.dark.primary,
  background: p.dark.background,
  accent: p.dark.accent,
}));

export const themes: Record<ThemeId, ThemeTokens> = {
  // ==================== CLASSIC (INDIGO) ====================
  dark: {
    "--exs-backdrop": "#1e293b", // slate-800
    "--exs-block": "#0f172a", // slate-900
    "--exs-surface": "#1e293b",
    "--exs-chart-bg": "#0f172a",
    "--exs-title": "#818cf8", // indigo-400
    "--exs-text": "#94a3b8", // slate-400
    "--exs-text-strong": "#e2e8f0", // slate-200
    "--exs-text-muted": "#64748b", // slate-500
    "--exs-accent": "#818cf8", // indigo-400
    "--exs-accent-dim": "#6366f1", // indigo-500
    "--exs-accent-hover": "#4338ca", // indigo-700
    "--exs-accent-text": "#ffffff",
    "--exs-icon": "#ffffff",
    "--exs-menu-bg": "#334155", // slate-700
    "--exs-menu-text": "#d1d5db", // gray-300
    "--exs-border": "#334155", // slate-700
    "--exs-border-dim": "#1e293b",
    "--exs-card-bg": "#818cf8",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#0f172a",
    "--exs-btn-primary-bg": "#4f46e5",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "rgba(255, 255, 255, 0.07)",
    "--exs-heatmap-lo": "#818cf8",
    "--exs-heatmap-hi": "#4338ca",
    "--exs-section-shadow": "0 4px 24px rgba(0, 0, 0, 0.4)",
  },
  classic: {
    // Alias to dark
    "--exs-backdrop": "#1e293b",
    "--exs-block": "#0f172a",
    "--exs-surface": "#1e293b",
    "--exs-chart-bg": "#0f172a",
    "--exs-title": "#818cf8",
    "--exs-text": "#94a3b8",
    "--exs-text-strong": "#e2e8f0",
    "--exs-text-muted": "#64748b",
    "--exs-accent": "#818cf8",
    "--exs-accent-dim": "#6366f1",
    "--exs-accent-hover": "#4338ca",
    "--exs-accent-text": "#ffffff",
    "--exs-icon": "#ffffff",
    "--exs-menu-bg": "#334155",
    "--exs-menu-text": "#d1d5db",
    "--exs-border": "#334155",
    "--exs-border-dim": "#1e293b",
    "--exs-card-bg": "#818cf8",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#0f172a",
    "--exs-btn-primary-bg": "#4f46e5",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "rgba(255, 255, 255, 0.07)",
    "--exs-heatmap-lo": "#818cf8",
    "--exs-heatmap-hi": "#4338ca",
    "--exs-section-shadow": "0 4px 24px rgba(0, 0, 0, 0.4)",
  },
  white: {
    "--exs-backdrop": "#f8fafc", // slate-50
    "--exs-block": "#ffffff", // clean elevated white block
    "--exs-surface": "#ffffff",
    "--exs-chart-bg": "#ffffff",
    "--exs-title": "#4338ca", // indigo-700 (heatmap-hi tone, contrast 8.1:1)
    "--exs-text": "#334155", // slate-700
    "--exs-text-strong": "#0f172a", // slate-900
    "--exs-text-muted": "#64748b", // slate-500
    "--exs-accent": "#4338ca", // indigo-700
    "--exs-accent-dim": "#3730a3", // indigo-800
    "--exs-accent-hover": "#312e81", // indigo-900
    "--exs-accent-text": "#ffffff",
    "--exs-icon": "#0f172a",
    "--exs-menu-bg": "#f1f5f9", // slate-100
    "--exs-menu-text": "#0f172a",
    "--exs-border": "#e2e8f0", // slate-200
    "--exs-border-dim": "#f1f5f9",
    "--exs-card-bg": "#4338ca",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#ffffff",
    "--exs-btn-primary-bg": "#4338ca",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "#e2e8f0",
    "--exs-heatmap-lo": "#a5b4fc",
    "--exs-heatmap-hi": "#4338ca",
    "--exs-section-shadow": "0 2px 12px rgba(15, 23, 42, 0.08), 0 0 0 1px rgba(15, 23, 42, 0.06)",
  },
  "classic-light": {
    // Alias to white
    "--exs-backdrop": "#f8fafc",
    "--exs-block": "#ffffff",
    "--exs-surface": "#ffffff",
    "--exs-chart-bg": "#ffffff",
    "--exs-title": "#4338ca",
    "--exs-text": "#334155",
    "--exs-text-strong": "#0f172a",
    "--exs-text-muted": "#64748b",
    "--exs-accent": "#4338ca",
    "--exs-accent-dim": "#3730a3",
    "--exs-accent-hover": "#312e81",
    "--exs-accent-text": "#ffffff",
    "--exs-icon": "#0f172a",
    "--exs-menu-bg": "#f1f5f9",
    "--exs-menu-text": "#0f172a",
    "--exs-border": "#e2e8f0",
    "--exs-border-dim": "#f1f5f9",
    "--exs-card-bg": "#4338ca",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#ffffff",
    "--exs-btn-primary-bg": "#4338ca",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "#e2e8f0",
    "--exs-heatmap-lo": "#a5b4fc",
    "--exs-heatmap-hi": "#4338ca",
    "--exs-section-shadow": "0 2px 12px rgba(15, 23, 42, 0.08), 0 0 0 1px rgba(15, 23, 42, 0.06)",
  },

  // ==================== TOKYO NIGHT (VIOLET) ====================
  "tokyo-night": {
    "--exs-backdrop": "#1a1b26",
    "--exs-block": "#13141f",
    "--exs-surface": "#24283b",
    "--exs-chart-bg": "#13141f",
    "--exs-title": "#bb9af7",
    "--exs-text": "#9ca3af",
    "--exs-text-strong": "#f3f3f3",
    "--exs-text-muted": "#6b7280",
    "--exs-accent": "#bb9af7",
    "--exs-accent-dim": "#9d7ada",
    "--exs-accent-hover": "#7a52c4",
    "--exs-accent-text": "#13141f",
    "--exs-icon": "#ffffff",
    "--exs-menu-bg": "#24283b",
    "--exs-menu-text": "#d1d5db",
    "--exs-border": "#2f354f",
    "--exs-border-dim": "#1a1b26",
    "--exs-card-bg": "#bb9af7",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#13141f",
    "--exs-btn-primary-bg": "#7c52c7",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "rgba(187, 154, 247, 0.08)",
    "--exs-heatmap-lo": "#d4b8fb",
    "--exs-heatmap-hi": "#7c4fd4",
    "--exs-section-shadow": "0 4px 24px rgba(0, 0, 0, 0.45)",
  },
  "tokyo-night-light": {
    "--exs-backdrop": "#f6f6fa",
    "--exs-block": "#ffffff",
    "--exs-surface": "#ffffff",
    "--exs-chart-bg": "#ffffff",
    "--exs-title": "#7c4fd4", // rich royal violet (heatmap-hi tone)
    "--exs-text": "#302c42",
    "--exs-text-strong": "#181528",
    "--exs-text-muted": "#68637c",
    "--exs-accent": "#7c4fd4",
    "--exs-accent-dim": "#6b38c9",
    "--exs-accent-hover": "#5628a8",
    "--exs-accent-text": "#ffffff",
    "--exs-icon": "#181528",
    "--exs-menu-bg": "#e3e1ef",
    "--exs-menu-text": "#181528",
    "--exs-border": "#d3d0e4",
    "--exs-border-dim": "#e5e3f1",
    "--exs-card-bg": "#7c4fd4",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#ffffff",
    "--exs-btn-primary-bg": "#7c4fd4",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "#e3e1ef",
    "--exs-heatmap-lo": "#d4b8fb",
    "--exs-heatmap-hi": "#7c4fd4",
    "--exs-section-shadow": "0 2px 12px rgba(24, 21, 40, 0.08), 0 0 0 1px rgba(24, 21, 40, 0.06)",
  },

  // ==================== SAKURA (PINK / CHERRY BLOSSOM) ====================
  sakura: {
    "--exs-backdrop": "#1f1d2e",
    "--exs-block": "#161422",
    "--exs-surface": "#2d2a3e",
    "--exs-chart-bg": "#161422",
    "--exs-title": "#ee87b8",
    "--exs-text": "#a69eb0",
    "--exs-text-strong": "#f8f7f9",
    "--exs-text-muted": "#786f85",
    "--exs-accent": "#ee87b8",
    "--exs-accent-dim": "#d06c9e",
    "--exs-accent-hover": "#b34d82",
    "--exs-accent-text": "#1f1624",
    "--exs-icon": "#ffffff",
    "--exs-menu-bg": "#2d2a3e",
    "--exs-menu-text": "#e2dfe7",
    "--exs-border": "#3d3954",
    "--exs-border-dim": "#1f1d2e",
    "--exs-card-bg": "#ee87b8",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#1f1624",
    "--exs-btn-primary-bg": "#b34d82",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "rgba(238, 135, 184, 0.08)",
    "--exs-heatmap-lo": "#f7bbd6",
    "--exs-heatmap-hi": "#b83d73",
    "--exs-section-shadow": "0 4px 24px rgba(0, 0, 0, 0.45)",
  },
  "sakura-light": {
    "--exs-backdrop": "#faf5f8",
    "--exs-block": "#ffffff",
    "--exs-surface": "#ffffff",
    "--exs-chart-bg": "#ffffff",
    "--exs-title": "#b83d73", // refined cherry blossom rose (heatmap-hi tone)
    "--exs-text": "#3b2c34",
    "--exs-text-strong": "#1e1319",
    "--exs-text-muted": "#786772",
    "--exs-accent": "#b83d73",
    "--exs-accent-dim": "#9c2d5e",
    "--exs-accent-hover": "#80204b",
    "--exs-accent-text": "#ffffff",
    "--exs-icon": "#1e1319",
    "--exs-menu-bg": "#f3e4ed",
    "--exs-menu-text": "#1e1319",
    "--exs-border": "#ecdfe6",
    "--exs-border-dim": "#f5e9f0",
    "--exs-card-bg": "#b83d73",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#ffffff",
    "--exs-btn-primary-bg": "#b83d73",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "#f3e4ed",
    "--exs-heatmap-lo": "#f7bbd6",
    "--exs-heatmap-hi": "#b83d73",
    "--exs-section-shadow": "0 2px 12px rgba(30, 19, 25, 0.08), 0 0 0 1px rgba(30, 19, 25, 0.06)",
  },

  // ==================== CORAL ROSE ====================
  "coral-rose": {
    "--exs-backdrop": "#1f1a1c",
    "--exs-block": "#161214",
    "--exs-surface": "#2c2428",
    "--exs-chart-bg": "#161214",
    "--exs-title": "#e77d8f",
    "--exs-text": "#a4979a",
    "--exs-text-strong": "#fdf6f7",
    "--exs-text-muted": "#706467",
    "--exs-accent": "#e77d8f",
    "--exs-accent-dim": "#cf6577",
    "--exs-accent-hover": "#b34d5f",
    "--exs-accent-text": "#1c0f12",
    "--exs-icon": "#ffffff",
    "--exs-menu-bg": "#2c2428",
    "--exs-menu-text": "#e7dedf",
    "--exs-border": "#3f3439",
    "--exs-border-dim": "#1f1a1c",
    "--exs-card-bg": "#e77d8f",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#1c0f12",
    "--exs-btn-primary-bg": "#b3485b",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "rgba(231, 125, 143, 0.08)",
    "--exs-heatmap-lo": "#f4b4be",
    "--exs-heatmap-hi": "#b3485b",
    "--exs-section-shadow": "0 4px 24px rgba(0, 0, 0, 0.45)",
  },
  "coral-rose-light": {
    "--exs-backdrop": "#fbf6f7",
    "--exs-block": "#ffffff",
    "--exs-surface": "#ffffff",
    "--exs-chart-bg": "#ffffff",
    "--exs-title": "#b3485b", // deep coral rose (heatmap-hi tone)
    "--exs-text": "#38262a",
    "--exs-text-strong": "#1f1013",
    "--exs-text-muted": "#786065",
    "--exs-accent": "#b3485b",
    "--exs-accent-dim": "#993748",
    "--exs-accent-hover": "#7d2a38",
    "--exs-accent-text": "#ffffff",
    "--exs-icon": "#1f1013",
    "--exs-menu-bg": "#f2dde2",
    "--exs-menu-text": "#1f1013",
    "--exs-border": "#e8cad1",
    "--exs-border-dim": "#f3e2e6",
    "--exs-card-bg": "#b3485b",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#ffffff",
    "--exs-btn-primary-bg": "#b3485b",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "#f2dde2",
    "--exs-heatmap-lo": "#f4b4be",
    "--exs-heatmap-hi": "#b3485b",
    "--exs-section-shadow": "0 2px 12px rgba(31, 16, 19, 0.08), 0 0 0 1px rgba(31, 16, 19, 0.06)",
  },

  // ==================== GOLDEN AMBER ====================
  "golden-amber": {
    "--exs-backdrop": "#1c1a17",
    "--exs-block": "#141310",
    "--exs-surface": "#292520",
    "--exs-chart-bg": "#141310",
    "--exs-title": "#f3b23d",
    "--exs-text": "#a39c91",
    "--exs-text-strong": "#fdfbf7",
    "--exs-text-muted": "#6e685f",
    "--exs-accent": "#f3b23d",
    "--exs-accent-dim": "#d99b26",
    "--exs-accent-hover": "#bf8315",
    "--exs-accent-text": "#1c1507",
    "--exs-icon": "#ffffff",
    "--exs-menu-bg": "#292520",
    "--exs-menu-text": "#e5ded4",
    "--exs-border": "#3d372e",
    "--exs-border-dim": "#1c1a17",
    "--exs-card-bg": "#f3b23d",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#1c1507",
    "--exs-btn-primary-bg": "#b87714",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "rgba(243, 178, 61, 0.08)",
    "--exs-heatmap-lo": "#f9d48b",
    "--exs-heatmap-hi": "#b87714",
    "--exs-section-shadow": "0 4px 24px rgba(0, 0, 0, 0.45)",
  },
  "golden-amber-light": {
    "--exs-backdrop": "#faf8f4",
    "--exs-block": "#ffffff",
    "--exs-surface": "#ffffff",
    "--exs-chart-bg": "#ffffff",
    "--exs-title": "#b87714", // warm amber bronze (heatmap-hi tone)
    "--exs-text": "#382e21",
    "--exs-text-strong": "#1c1507",
    "--exs-text-muted": "#736553",
    "--exs-accent": "#b87714",
    "--exs-accent-dim": "#9c610b",
    "--exs-accent-hover": "#7e4d05",
    "--exs-accent-text": "#ffffff",
    "--exs-icon": "#1c1507",
    "--exs-menu-bg": "#ede2d0",
    "--exs-menu-text": "#1c1507",
    "--exs-border": "#dfd0b8",
    "--exs-border-dim": "#ede3d2",
    "--exs-card-bg": "#b87714",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#ffffff",
    "--exs-btn-primary-bg": "#b87714",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "#ede2d0",
    "--exs-heatmap-lo": "#f9d48b",
    "--exs-heatmap-hi": "#b87714",
    "--exs-section-shadow": "0 2px 12px rgba(28, 21, 7, 0.08), 0 0 0 1px rgba(28, 21, 7, 0.06)",
  },

  // ==================== DESERT SAND ====================
  "desert-sand": {
    "--exs-backdrop": "#1d1b18",
    "--exs-block": "#151311",
    "--exs-surface": "#2a2722",
    "--exs-chart-bg": "#151311",
    "--exs-title": "#d8b172",
    "--exs-text": "#9e978d",
    "--exs-text-strong": "#fbf8f2",
    "--exs-text-muted": "#6b655c",
    "--exs-accent": "#d8b172",
    "--exs-accent-dim": "#be9758",
    "--exs-accent-hover": "#a27f42",
    "--exs-accent-text": "#1b160e",
    "--exs-icon": "#ffffff",
    "--exs-menu-bg": "#2a2722",
    "--exs-menu-text": "#e2ded6",
    "--exs-border": "#3c3730",
    "--exs-border-dim": "#1d1b18",
    "--exs-card-bg": "#d8b172",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#1b160e",
    "--exs-btn-primary-bg": "#9c793d",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "rgba(216, 177, 114, 0.08)",
    "--exs-heatmap-lo": "#eccea0",
    "--exs-heatmap-hi": "#9c793d",
    "--exs-section-shadow": "0 4px 24px rgba(0, 0, 0, 0.45)",
  },
  "desert-sand-light": {
    "--exs-backdrop": "#faf8f5",
    "--exs-block": "#ffffff",
    "--exs-surface": "#ffffff",
    "--exs-chart-bg": "#ffffff",
    "--exs-title": "#9c793d", // desert ochre (heatmap-hi tone)
    "--exs-text": "#362d22",
    "--exs-text-strong": "#1a140d",
    "--exs-text-muted": "#716454",
    "--exs-accent": "#9c793d",
    "--exs-accent-dim": "#836228",
    "--exs-accent-hover": "#694e1c",
    "--exs-accent-text": "#ffffff",
    "--exs-icon": "#1a140d",
    "--exs-menu-bg": "#eae0cf",
    "--exs-menu-text": "#1a140d",
    "--exs-border": "#dbcbb4",
    "--exs-border-dim": "#eae1d3",
    "--exs-card-bg": "#9c793d",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#ffffff",
    "--exs-btn-primary-bg": "#9c793d",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "#eae0cf",
    "--exs-heatmap-lo": "#eccea0",
    "--exs-heatmap-hi": "#9c793d",
    "--exs-section-shadow": "0 2px 12px rgba(26, 20, 13, 0.08), 0 0 0 1px rgba(26, 20, 13, 0.06)",
  },

  // ==================== FOREST GREEN ====================
  "forest-green": {
    "--exs-backdrop": "#1e2030",
    "--exs-block": "#151624",
    "--exs-surface": "#282e44",
    "--exs-chart-bg": "#151624",
    "--exs-title": "#9ece6a",
    "--exs-text": "#949ea8",
    "--exs-text-strong": "#f2f6ee",
    "--exs-text-muted": "#606975",
    "--exs-accent": "#9ece6a",
    "--exs-accent-dim": "#7ea84f",
    "--exs-accent-hover": "#618a35",
    "--exs-accent-text": "#0f1a0e",
    "--exs-icon": "#ffffff",
    "--exs-menu-bg": "#282e44",
    "--exs-menu-text": "#d9e2dc",
    "--exs-border": "#363d57",
    "--exs-border-dim": "#1e2030",
    "--exs-card-bg": "#9ece6a",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#0f1a0e",
    "--exs-btn-primary-bg": "#5f8737",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "rgba(158, 206, 106, 0.08)",
    "--exs-heatmap-lo": "#c8e89b",
    "--exs-heatmap-hi": "#4d8225",
    "--exs-section-shadow": "0 4px 24px rgba(0, 0, 0, 0.45)",
  },
  "forest-green-light": {
    "--exs-backdrop": "#f6f9f4",
    "--exs-block": "#ffffff",
    "--exs-surface": "#ffffff",
    "--exs-chart-bg": "#ffffff",
    "--exs-title": "#4d8225", // deep botanical forest (heatmap-hi tone)
    "--exs-text": "#24331d",
    "--exs-text-strong": "#101c0c",
    "--exs-text-muted": "#5a6d52",
    "--exs-accent": "#4d8225",
    "--exs-accent-dim": "#3f6e1d",
    "--exs-accent-hover": "#2f5414",
    "--exs-accent-text": "#ffffff",
    "--exs-icon": "#101c0c",
    "--exs-menu-bg": "#dfead9",
    "--exs-menu-text": "#101c0c",
    "--exs-border": "#cadcc2",
    "--exs-border-dim": "#e3edd9",
    "--exs-card-bg": "#4d8225",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#ffffff",
    "--exs-btn-primary-bg": "#4d8225",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "#dfead9",
    "--exs-heatmap-lo": "#c8e89b",
    "--exs-heatmap-hi": "#4d8225",
    "--exs-section-shadow": "0 2px 12px rgba(16, 28, 12, 0.08), 0 0 0 1px rgba(16, 28, 12, 0.06)",
  },

  // ==================== OCEAN BLUE ====================
  "ocean-blue": {
    "--exs-backdrop": "#192330",
    "--exs-block": "#121a24",
    "--exs-surface": "#24283b",
    "--exs-chart-bg": "#121a24",
    "--exs-title": "#7aa2f7",
    "--exs-text": "#8e9db3",
    "--exs-text-strong": "#f0f4f9",
    "--exs-text-muted": "#5b6c82",
    "--exs-accent": "#7aa2f7",
    "--exs-accent-dim": "#567ad4",
    "--exs-accent-hover": "#3d60b5",
    "--exs-accent-text": "#0f172a",
    "--exs-icon": "#ffffff",
    "--exs-menu-bg": "#24283b",
    "--exs-menu-text": "#d6dfeb",
    "--exs-border": "#303b54",
    "--exs-border-dim": "#192330",
    "--exs-card-bg": "#7aa2f7",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#0f172a",
    "--exs-btn-primary-bg": "#3d63c4",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "rgba(122, 162, 247, 0.08)",
    "--exs-heatmap-lo": "#b3c9fb",
    "--exs-heatmap-hi": "#3d63c4",
    "--exs-section-shadow": "0 4px 24px rgba(0, 0, 0, 0.45)",
  },
  "ocean-blue-light": {
    "--exs-backdrop": "#f5f8fc",
    "--exs-block": "#ffffff",
    "--exs-surface": "#ffffff",
    "--exs-chart-bg": "#ffffff",
    "--exs-title": "#3d63c4", // deep cobalt ocean (heatmap-hi tone)
    "--exs-text": "#233247",
    "--exs-text-strong": "#0e1929",
    "--exs-text-muted": "#596c85",
    "--exs-accent": "#3d63c4",
    "--exs-accent-dim": "#2b5ecf",
    "--exs-accent-hover": "#1e46a8",
    "--exs-accent-text": "#ffffff",
    "--exs-icon": "#0e1929",
    "--exs-menu-bg": "#dbe5f5",
    "--exs-menu-text": "#0e1929",
    "--exs-border": "#c6d6ee",
    "--exs-border-dim": "#e0eaf7",
    "--exs-card-bg": "#3d63c4",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#ffffff",
    "--exs-btn-primary-bg": "#3d63c4",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "#dbe5f5",
    "--exs-heatmap-lo": "#b3c9fb",
    "--exs-heatmap-hi": "#3d63c4",
    "--exs-section-shadow": "0 2px 12px rgba(14, 25, 41, 0.08), 0 0 0 1px rgba(14, 25, 41, 0.06)",
  },

  // ==================== COBALT BLUE ====================
  "cobalt-blue": {
    "--exs-backdrop": "#161b26",
    "--exs-block": "#10141d",
    "--exs-surface": "#212838",
    "--exs-chart-bg": "#10141d",
    "--exs-title": "#4e80ee",
    "--exs-text": "#8d98ab",
    "--exs-text-strong": "#f0f4fa",
    "--exs-text-muted": "#5b667a",
    "--exs-accent": "#4e80ee",
    "--exs-accent-dim": "#386ad6",
    "--exs-accent-hover": "#2454bf",
    "--exs-accent-text": "#ffffff",
    "--exs-icon": "#ffffff",
    "--exs-menu-bg": "#212838",
    "--exs-menu-text": "#d8e1ee",
    "--exs-border": "#2e394f",
    "--exs-border-dim": "#161b26",
    "--exs-card-bg": "#4e80ee",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#ffffff",
    "--exs-btn-primary-bg": "#2b5ecf",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "rgba(78, 128, 238, 0.08)",
    "--exs-heatmap-lo": "#9cbbf7",
    "--exs-heatmap-hi": "#2659c9",
    "--exs-section-shadow": "0 4px 24px rgba(0, 0, 0, 0.45)",
  },
  "cobalt-blue-light": {
    "--exs-backdrop": "#f5f7fc",
    "--exs-block": "#ffffff",
    "--exs-surface": "#ffffff",
    "--exs-chart-bg": "#ffffff",
    "--exs-title": "#2659c9", // deep cobalt (heatmap-hi tone)
    "--exs-text": "#202f4a",
    "--exs-text-strong": "#0c182b",
    "--exs-text-muted": "#526685",
    "--exs-accent": "#2659c9",
    "--exs-accent-dim": "#1d47a8",
    "--exs-accent-hover": "#153685",
    "--exs-accent-text": "#ffffff",
    "--exs-icon": "#0c182b",
    "--exs-menu-bg": "#dbe4f7",
    "--exs-menu-text": "#0c182b",
    "--exs-border": "#c4d3f2",
    "--exs-border-dim": "#dbe5f7",
    "--exs-card-bg": "#2659c9",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#ffffff",
    "--exs-btn-primary-bg": "#2659c9",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "#dbe4f7",
    "--exs-heatmap-lo": "#9cbbf7",
    "--exs-heatmap-hi": "#2659c9",
    "--exs-section-shadow": "0 2px 12px rgba(12, 24, 43, 0.08), 0 0 0 1px rgba(12, 24, 43, 0.06)",
  },

  // ==================== TADOKU DARK ====================
  "tadoku-default": {
    "--exs-backdrop": "#1b1b1b",
    "--exs-block": "#141414",
    "--exs-surface": "#2a2a2a",
    "--exs-chart-bg": "#141414",
    "--exs-title": "#bb9af7",
    "--exs-text": "#9ca3af",
    "--exs-text-strong": "#f3f3f3",
    "--exs-text-muted": "#6b7280",
    "--exs-accent": "#bb9af7",
    "--exs-accent-dim": "#9d7ada",
    "--exs-accent-hover": "#7a52c4",
    "--exs-accent-text": "#131022",
    "--exs-icon": "#ffffff",
    "--exs-menu-bg": "#2a2a2a",
    "--exs-menu-text": "#d1d5db",
    "--exs-border": "#383838",
    "--exs-border-dim": "#222222",
    "--exs-card-bg": "#bb9af7",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#131022",
    "--exs-btn-primary-bg": "#7c52c7",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "rgba(187, 154, 247, 0.08)",
    "--exs-heatmap-lo": "#d4b8fb",
    "--exs-heatmap-hi": "#7c4fd4",
    "--exs-section-shadow": "0 4px 24px rgba(0, 0, 0, 0.4)",
  },
  "tadoku-default-light": {
    "--exs-backdrop": "#f6f6f6",
    "--exs-block": "#ffffff",
    "--exs-surface": "#ffffff",
    "--exs-chart-bg": "#ffffff",
    "--exs-title": "#7c4fd4", // royal purple
    "--exs-text": "#2d2d2d",
    "--exs-text-strong": "#111111",
    "--exs-text-muted": "#6b6b6b",
    "--exs-accent": "#7c4fd4",
    "--exs-accent-dim": "#6b38c9",
    "--exs-accent-hover": "#5628a8",
    "--exs-accent-text": "#ffffff",
    "--exs-icon": "#111111",
    "--exs-menu-bg": "#e0e0e0",
    "--exs-menu-text": "#111111",
    "--exs-border": "#cccccc",
    "--exs-border-dim": "#e0e0e0",
    "--exs-card-bg": "#7c4fd4",
    "--exs-card-border": "transparent",
    "--exs-card-line": "transparent",
    "--exs-card-text": "#ffffff",
    "--exs-btn-primary-bg": "#7c4fd4",
    "--exs-btn-primary-text": "#ffffff",
    "--exs-heatmap-empty": "#e0e0e0",
    "--exs-heatmap-lo": "#d4b8fb",
    "--exs-heatmap-hi": "#7c4fd4",
    "--exs-section-shadow": "0 2px 12px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.06)",
  },
};
