import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet, type ViewStyle } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
// Nova PDKS: the day is a time card. Navy card on a cool near-white ground, blue for actions, cyan for what is live.
// Titles and figures are set in Outfit; things arrive like a stamp.
export const palette = {
  light: {
    background: "#f6f8fc",
    foreground: "#12224a",
    card: "#ffffff",
    cardForeground: "#12224a",
    primary: "#1a66d1",
    primaryForeground: "#ffffff",
    secondary: "#e6eaf3",
    secondaryForeground: "#12224a",
    muted: "#e6eaf3",
    mutedForeground: "#54617d",
    destructive: "#be2828",
    destructiveForeground: "#ffffff",
    border: "#dde2ed",
    input: "#eaeef6",
  },
  dark: {
    background: "#091024",
    foreground: "#f3f6fc",
    card: "#131d3a",
    cardForeground: "#f3f6fc",
    primary: "#62a5ff",
    primaryForeground: "#06122b",
    secondary: "#1b2748",
    secondaryForeground: "#f3f6fc",
    muted: "#1b2748",
    mutedForeground: "#a0adc8",
    destructive: "#ff786e",
    destructiveForeground: "#220604",
    border: "#26335a",
    input: "#1b2748",
  },
} as const;

// Colours beyond the semantic set: the time card and the three states of a day.
export const brand = {
  light: {
    timeCard: "#0f2350",
    onTimeCard: "#ffffff",
    onTimeCardMuted: "#b7c5e6",
    timeCardLine: "rgba(255,255,255,0.16)",
    live: "#5fd4ea",
    success: "#1b7a52",
    successSoft: "#e1f2ea",
    warning: "#8a5a10",
    warningSoft: "#f8eedb",
    dangerSoft: "#fbe8e6",
    primarySoft: "#dde9f9",
  },
  dark: {
    timeCard: "#1a2f6e",
    onTimeCard: "#ffffff",
    onTimeCardMuted: "#b7c5e6",
    timeCardLine: "rgba(255,255,255,0.16)",
    live: "#5fd4ea",
    success: "#6fdcaa",
    successSoft: "#12352a",
    warning: "#f0c36a",
    warningSoft: "#3a2c10",
    dangerSoft: "#421a1c",
    primarySoft: "#182c55",
  },
} as const;

export const fonts = { medium: "Outfit_500Medium", semibold: "Outfit_600SemiBold", bold: "Outfit_700Bold" } as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

export function useBrand() {
  return brand[useAppColorScheme()];
}

/** Depth for what holds the main thing or floats: a faint ring with a low shadow; a lighter ring and no shadow in dark. */
export function useDepth(): ViewStyle {
  const dark = useAppColorScheme() === "dark";
  return dark
    ? { borderWidth: StyleSheet.hairlineWidth, borderColor: "rgba(255,255,255,0.12)" }
    : {
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: "rgba(18,34,74,0.07)",
        shadowColor: "#12224a",
        shadowOpacity: 0.14,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 8 },
        elevation: 4,
      };
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};
