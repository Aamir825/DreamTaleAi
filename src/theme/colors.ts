/**
 * Semantic color tokens for light and dark themes.
 * Used for values that NativeWind classes can't easily express
 * (e.g. StatusBar, navigation theming, dynamic inline styles).
 */
export const palette = {
  primary: "#0F5132", // dark green
  primaryLight: "#D4AF37", // gold
  primaryDark: "#0A3D2E", // deep forest
  accent: "#D4AF37", // gold
};

export interface ThemeColors {
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
}

export const lightColors: ThemeColors = {
  background: "#F8FAFC",
  surface: "#FFFFFF",
  text: "#0F172A",
  textMuted: "#64748B",
  border: "#E2E8F0",
  primary: palette.primary,
};

export const darkColors: ThemeColors = {
  background: "#0B1120",
  surface: "#0F1A2A",
  text: "#F1F5F9",
  textMuted: "#94A3B8",
  border: "#1E293B",
  primary: palette.primaryLight,
};

export const getColors = (isDark: boolean): ThemeColors =>
  isDark ? darkColors : lightColors;
