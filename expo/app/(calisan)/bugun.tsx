import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import Animated from "react-native-reanimated";

import { ScreenTitle, SectionTitle, useTabPadding } from "@/components/app/parts";
import { TimeCard } from "@/components/app/TimeCard";
import { useNow } from "@/components/native";
import { buildHistory, ME } from "@/lib/data";
import { readable } from "@/lib/layout";
import { useEntrance } from "@/lib/motion";
import { useStore } from "@/lib/store";
import { space, useBrand, useThemeColors } from "@/lib/theme";
import { addDays, clockOf, DAYS_SHORT, dayKey, duration, longDate, netMinutes, workedMinutes } from "@/lib/time";

const FULL_DAY = 9 * 60;
const BAR = 56;

export default function Today() {
  const pad = useTabPadding();
  const c = useThemeColors();
  const b = useBrand();
  const enter = useEntrance("bugun");
  const { punches } = useStore();
  const now = useNow("minute");
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const history = buildHistory(today);
  const worked = workedMinutes(punches, now.getTime());

  // Monday to Sunday of this week: past days from the records, today from the card.
  const monday = addDays(today, -((today.getDay() + 6) % 7));
  const week = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(monday, i);
    const key = dayKey(date);
    const isToday = key === dayKey(today);
    const record = history.find((h) => h.key === key);
    const minutes = isToday ? worked : record && record.inMin !== null && record.outMin !== null ? netMinutes(record.inMin, record.outMin) : 0;
    return { key, label: DAYS_SHORT[date.getDay()] ?? "", minutes, isToday, leave: record?.note === "izin" };
  });
  const weekTotal = week.reduce((sum, d) => sum + d.minutes, 0);
  const recent = [...punches].reverse().slice(0, 3);

  return (
    <ScrollView
      className="bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ ...readable, ...pad, paddingHorizontal: space.margin }}
    >
      <ScreenTitle caption={`Merhaba ${ME.first}`}>{longDate(today)}</ScreenTitle>

      <Animated.View entering={enter(0)} style={{ marginTop: space.margin }}>
        <TimeCard punches={punches} onScan={() => router.push("/okut")} />
      </Animated.View>

      <Animated.View entering={enter(1)} style={{ marginTop: space.group }}>
        <SectionTitle trailing={<Text className="text-[15px] text-muted-foreground">{duration(weekTotal)}</Text>}>Bu hafta</SectionTitle>
        <View className="flex-row gap-stack">
          {week.map((d) => (
            <View
              key={d.key}
              className="flex-1 items-center gap-stack"
              accessible
              accessibilityLabel={`${d.label}: ${d.leave ? "izin" : d.minutes ? duration(d.minutes) : "kayıt yok"}`}
            >
              <View style={{ height: BAR, width: "100%", borderRadius: 8, backgroundColor: c.muted, justifyContent: "flex-end", overflow: "hidden" }}>
                <View
                  style={{
                    height: Math.max(d.minutes ? 6 : 0, Math.min(1, d.minutes / FULL_DAY) * BAR),
                    backgroundColor: c.primary,
                    opacity: d.isToday ? 1 : 0.4,
                    borderRadius: 8,
                  }}
                />
              </View>
              <Text className={d.isToday ? "text-[13px] font-semibold text-primary" : "text-[13px] text-muted-foreground"}>{d.label}</Text>
            </View>
          ))}
        </View>
      </Animated.View>

      <View className="mt-group">
        <SectionTitle
          trailing={
            <Pressable accessibilityRole="link" onPress={() => router.navigate("/kayitlar")} hitSlop={12} className="active:opacity-60">
              <Text className="text-[15px] text-primary">Tüm kayıtlar</Text>
            </Pressable>
          }
        >
          Bugünkü hareketler
        </SectionTitle>
        <View className="rounded-card bg-card px-inset">
          {recent.map((p, i) => (
            <View
              key={p.at}
              className={`min-h-[56px] flex-row items-center gap-item ${i < recent.length - 1 ? "border-b-hairline border-border" : ""}`}
            >
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: p.kind === "giris" ? b.success : c.mutedForeground }} />
              <View className="flex-1">
                <Text className="text-[17px] text-foreground">{p.kind === "giris" ? "Giriş" : "Çıkış"}</Text>
                <Text className="text-[13px] text-muted-foreground">{p.point}</Text>
              </View>
              <Text className="font-display text-[17px] text-foreground" style={{ fontVariant: ["tabular-nums"] }}>
                {clockOf(p.at)}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
