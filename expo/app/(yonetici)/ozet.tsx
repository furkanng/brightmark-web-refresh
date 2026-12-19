import { router } from "expo-router";
import { FlatList, Pressable, Text, View } from "react-native";

import { Avatar, Icon, ScreenTitle, SectionTitle, Tone, useTabPadding } from "@/components/app/parts";
import { type Employee, EMPLOYEES } from "@/lib/data";
import { readable } from "@/lib/layout";
import { useStore } from "@/lib/store";
import { radius, space, useBrand, useDepth, useThemeColors } from "@/lib/theme";
import { longDate } from "@/lib/time";

function PersonRow({ person, detail, tone }: { person: Employee; detail: string; tone?: { kind: "warning" | "danger"; label: string } }) {
  const c = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(`/kisi/${person.id}`)}
      className="min-h-[60px] flex-row items-center gap-item border-b-hairline border-border active:bg-secondary"
    >
      <Avatar name={person.name} />
      <View className="flex-1">
        <Text className="text-[17px] text-foreground">{person.name}</Text>
        <Text className="text-[13px] text-muted-foreground">{detail}</Text>
      </View>
      {tone ? <Tone kind={tone.kind}>{tone.label}</Tone> : null}
      <Icon name="chevron.right" size={16} color={c.mutedForeground} />
    </Pressable>
  );
}

export default function Overview() {
  const pad = useTabPadding();
  const c = useThemeColors();
  const b = useBrand();
  const depth = useDepth();
  const { approvals } = useStore();
  const pending = approvals.filter((a) => a.status === "bekliyor");

  const count = (p: Employee["presence"]) => EMPLOYEES.filter((e) => e.presence === p).length;
  const inside = count("iceride") + count("molada");
  const parts = [
    { key: "iceride", label: "İçeride", n: inside, color: b.live },
    { key: "cikti", label: "Çıktı", n: count("cikti"), color: b.onTimeCardMuted },
    { key: "izinli", label: "İzinli", n: count("izinli"), color: c.primary },
    { key: "gelmedi", label: "Gelmedi", n: count("gelmedi"), color: c.destructive },
    { key: "planli", label: "Sonraki vardiya", n: count("planli"), color: b.timeCardLine },
  ].filter((p) => p.n > 0);

  const attention = EMPLOYEES.filter((e) => e.presence === "gelmedi" || e.late);
  const arrivals = EMPLOYEES.filter((e) => e.checkIn && !e.late).sort((x, y) => (y.checkIn ?? "").localeCompare(x.checkIn ?? ""));

  return (
    <FlatList
      className="bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ ...readable, ...pad, paddingHorizontal: space.margin }}
      data={arrivals}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PersonRow person={item} detail={`${item.checkIn} · ${item.point}`} />}
      ListHeaderComponent={
        <View>
          <ScreenTitle caption={longDate(new Date())}>Atlas Ambalaj</ScreenTitle>

          <View style={[{ backgroundColor: b.timeCard, borderRadius: radius.hero, padding: 20, marginTop: 20 }, depth]}>
            <View className="flex-row items-baseline gap-stack">
              <Text style={{ color: b.onTimeCard, fontFamily: "Outfit_700Bold", fontSize: 56, lineHeight: 64, fontVariant: ["tabular-nums"] }}>{inside}</Text>
              <Text style={{ color: b.onTimeCardMuted, fontFamily: "Outfit_500Medium", fontSize: 22 }}>kişi içeride</Text>
            </View>
            <View
              accessible
              accessibilityLabel={parts.map((p) => `${p.label} ${p.n}`).join(", ")}
              style={{ flexDirection: "row", height: 12, borderRadius: 6, overflow: "hidden", gap: 2, marginTop: 12 }}
            >
              {parts.map((p) => (
                <View key={p.key} style={{ flex: p.n, backgroundColor: p.color }} />
              ))}
            </View>
            <View className="mt-inset flex-row flex-wrap gap-x-inset gap-y-stack">
              {parts.slice(1).map((p) => (
                <View key={p.key} className="flex-row items-center gap-stack">
                  <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: p.color }} />
                  <Text style={{ color: b.onTimeCard, fontSize: 13 }}>
                    {p.label} {p.n}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {pending.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => router.navigate("/onaylar")}
              className="mt-item min-h-[60px] flex-row items-center gap-item rounded-card bg-card px-inset active:opacity-80"
            >
              <Icon name="checkmark.circle" size={24} color={c.primary} />
              <Text className="flex-1 text-[17px] text-foreground">{pending.length} talep onayınızı bekliyor</Text>
              <Icon name="chevron.right" size={16} color={c.mutedForeground} />
            </Pressable>
          ) : null}

          <View className="mt-group">
            <SectionTitle>İlgilenmeniz gerekenler</SectionTitle>
            {attention.map((e) => (
              <PersonRow
                key={e.id}
                person={e}
                detail={e.department}
                tone={e.presence === "gelmedi" ? { kind: "danger", label: "Gelmedi" } : { kind: "warning", label: `${e.checkIn} geç` }}
              />
            ))}
          </View>

          <View className="mt-group">
            <SectionTitle>Bugünkü girişler</SectionTitle>
          </View>
        </View>
      }
    />
  );
}
