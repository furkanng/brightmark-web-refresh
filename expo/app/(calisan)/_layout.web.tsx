import { Tabs } from "expo-router/js-tabs";
import { SymbolView } from "expo-symbols";

import { FloatingTabBar } from "@/components/floating-tab-bar";
import { useStore } from "@/lib/store";
import { employeeTabs } from "@/lib/tabs";
import { useThemeColors } from "@/lib/theme";

export default function TabsLayout() {
  const colors = useThemeColors();
  const pending = useStore().approvals.filter((a) => a.status === "bekliyor").length;
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.primary }} tabBar={(props) => <FloatingTabBar {...props} />}>
      {employeeTabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            ...(tab.name === "onaylar" && pending > 0 ? { tabBarBadge: pending } : {}),
            tabBarIcon: ({ color, size }) => <SymbolView name={{ web: tab.web }} tintColor={color} size={size} />,
          }}
        />
      ))}
    </Tabs>
  );
}
