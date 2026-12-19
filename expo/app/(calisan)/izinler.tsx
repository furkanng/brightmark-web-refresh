import { router } from "expo-router";
import { FlatList, Text, View } from "react-native";

import { ScreenTitle, SectionTitle, Tone, type ToneKind, useTabPadding } from "@/components/app/parts";
import { Button } from "@/components/ui/Button";
import { ANNUAL_LEAVE_DAYS, type Leave, LEAVE_LABEL, type LeaveStatus } from "@/lib/data";
import { readable } from "@/lib/layout";
import { useStore } from "@/lib/store";
import { space, useThemeColors } from "@/lib/theme";
import { daySpan, shortDate } from "@/lib/time";

const STATUS: Record<LeaveStatus, { label: string; kind: ToneKind }> = {
  bekliyor: { label: "Onay bekliyor", kind: "warning" },
  onaylandi: { label: "Onaylandı", kind: "success" },
  reddedildi: { label: "Reddedildi", kind: "danger" },
};

function Row({ leave }: { leave: Leave }) {
  const from = new Date(leave.from);
  const to = new Date(leave.to);
  const days = daySpan(from, to);
  return (
    <View className="min-h-[64px] flex-row items-center gap-item border-b-hairline border-border">
      <View className="flex-1">
        <Text className="text-[17px] text-foreground">{LEAVE_LABEL[leave.type]}</Text>
        <Text className="text-[13px] text-muted-foreground">
          {days === 1 ? shortDate(from) : `${shortDate(from)} – ${shortDate(to)}`}, {days} gün
        </Text>
      </View>
      <Tone kind={STATUS[leave.status].kind}>{STATUS[leave.status].label}</Tone>
    </View>
  );
}

export default function Leaves() {
  const pad = useTabPadding();
  const c = useThemeColors();
  const { leaves } = useStore();
  const used = leaves
    .filter((l) => l.type === "yillik" && l.status === "onaylandi")
    .reduce((sum, l) => sum + daySpan(new Date(l.from), new Date(l.to)), 0);
  const left = Math.max(0, ANNUAL_LEAVE_DAYS - used);

  return (
    <FlatList
      className="bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ ...readable, ...pad, paddingHorizontal: space.margin }}
      data={leaves}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <Row leave={item} />}
      ListHeaderComponent={
        <View>
          <ScreenTitle>İzinler</ScreenTitle>
          <View className="mt-margin">
            <Text className="text-[15px] text-muted-foreground">Kalan yıllık izin</Text>
            <View className="flex-row items-baseline gap-stack">
              <Text className="font-display-bold text-[34px] leading-[42px] text-foreground">{left}</Text>
              <Text className="font-display-medium text-[17px] text-muted-foreground">gün</Text>
            </View>
            <View
              accessible
              accessibilityLabel={`${ANNUAL_LEAVE_DAYS} günün ${used} günü kullanıldı`}
              style={{ height: 8, borderRadius: 4, backgroundColor: c.muted, overflow: "hidden", marginTop: 8 }}
            >
              <View style={{ width: `${(used / ANNUAL_LEAVE_DAYS) * 100}%`, height: 8, borderRadius: 4, backgroundColor: c.primary }} />
            </View>
            <Text className="mt-stack text-[13px] text-muted-foreground">
              {ANNUAL_LEAVE_DAYS} günün {used} günü kullanıldı
            </Text>
          </View>
          <Button className="mt-margin min-h-[52px]" onPress={() => router.push("/izin-yeni")}>
            İzin iste
          </Button>
          <View className="mt-group">
            <SectionTitle>Taleplerim</SectionTitle>
          </View>
        </View>
      }
      ListEmptyComponent={<Text className="text-[15px] text-muted-foreground">İzin talepleriniz burada görünür.</Text>}
    />
  );
}
