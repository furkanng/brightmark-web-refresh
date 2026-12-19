import { NativeTabs } from "expo-router/native-tabs";

import { usePlatformTabsOptions } from "@/components/native";
import { useStore } from "@/lib/store";
import { accentTint, employeeTabs } from "@/lib/tabs";
import { useAppColorScheme, useThemeColors } from "@/lib/theme";

export default function TabsLayout() {
  const tabs = usePlatformTabsOptions();
  const colors = useThemeColors();
  const scheme = useAppColorScheme();
  const pending = useStore().approvals.filter((a) => a.status === "bekliyor").length;
  return (
    <NativeTabs {...tabs} tintColor={colors.primary} indicatorColor={accentTint[scheme]} labelVisibilityMode="labeled">
      {employeeTabs.map((tab) => (
        <NativeTabs.Trigger key={tab.name} name={tab.name}>
          <NativeTabs.Trigger.Icon sf={tab.sf} md={tab.md} />
          <NativeTabs.Trigger.Label>{tab.title}</NativeTabs.Trigger.Label>
          {tab.name === "onaylar" && pending > 0 ? <NativeTabs.Trigger.Badge>{String(pending)}</NativeTabs.Trigger.Badge> : null}
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}
