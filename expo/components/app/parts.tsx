import { type AndroidSymbol, type SFSymbol, SymbolView } from "expo-symbols";
import type { ReactNode } from "react";
import { Platform, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarClearance } from "@/components/floating-tab-bar";
import { initials } from "@/lib/data";
import { symbolProps } from "@/lib/symbols";
import { space, useBrand, useThemeColors } from "@/lib/theme";

export function Icon({ name, size = 22, color, android }: { name: SFSymbol; size?: number; color: string; android?: AndroidSymbol }) {
  return <SymbolView {...symbolProps(name, android ? { android } : {})} size={size} tintColor={color} />;
}

/** Top and bottom padding for a tab screen's scroll content: iPhone insets it natively, Android and Quick view do not. */
export function useTabPadding() {
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  return {
    paddingTop: (Platform.OS === "ios" ? 0 : insets.top) + space.inset,
    paddingBottom: (Platform.OS === "web" ? clearance : 0) + space.group,
  };
}

/** A tab's own title, in the app's display face. */
export function ScreenTitle({ children, caption }: { children: string; caption?: string }) {
  return (
    <View className="gap-inline">
      {caption ? <Text className="text-[15px] text-muted-foreground">{caption}</Text> : null}
      <Text accessibilityRole="header" className="font-display-bold text-[28px] leading-[34px] text-foreground">
        {children}
      </Text>
    </View>
  );
}

export function SectionTitle({ children, trailing }: { children: string; trailing?: ReactNode }) {
  return (
    <View className="mb-item flex-row items-center justify-between">
      <Text accessibilityRole="header" className="font-display text-[17px] text-foreground">
        {children}
      </Text>
      {trailing}
    </View>
  );
}

export type ToneKind = "success" | "warning" | "danger" | "muted" | "primary";

/** A state said in a word, on a soft fill of its own colour. */
export function Tone({ kind, children }: { kind: ToneKind; children: string }) {
  const c = useThemeColors();
  const b = useBrand();
  const map = {
    success: { bg: b.successSoft, fg: b.success },
    warning: { bg: b.warningSoft, fg: b.warning },
    danger: { bg: b.dangerSoft, fg: c.destructive },
    muted: { bg: c.muted, fg: c.mutedForeground },
    primary: { bg: b.primarySoft, fg: c.primary },
  }[kind];
  return (
    <View style={{ backgroundColor: map.bg, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 }}>
      <Text style={{ color: map.fg, fontSize: 13, fontWeight: "600" }}>{children}</Text>
    </View>
  );
}

export function Avatar({ name, size = 40 }: { name: string; size?: number }) {
  const c = useThemeColors();
  const b = useBrand();
  return (
    <View
      aria-hidden
      importantForAccessibility="no-hide-descendants"
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: b.primarySoft, alignItems: "center", justifyContent: "center" }}
    >
      <Text style={{ color: c.primary, fontSize: size * 0.38, fontFamily: "Outfit_600SemiBold" }}>{initials(name)}</Text>
    </View>
  );
}

/** One line of a grouped list: a label and its value. */
export function InfoRow({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <View className={last ? "min-h-[48px] flex-row items-center gap-item" : "min-h-[48px] flex-row items-center gap-item border-b-hairline border-border"}>
      <Text className="text-[15px] text-muted-foreground">{label}</Text>
      <Text className="flex-1 text-right text-[15px] text-foreground">{value}</Text>
    </View>
  );
}
