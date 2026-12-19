import { FlatList, Text, View } from "react-native";

import { ScreenTitle, Tone, useTabPadding } from "@/components/app/parts";
import { useNow } from "@/components/native";
import { buildHistory, type DayRecord, SHIFT } from "@/lib/data";
import { readable } from "@/lib/layout";
import { useStore } from "@/lib/store";
import { space } from "@/lib/theme";
import { clock, DAYS_SHORT, duration, isLate, MONTHS, netMinutes, workedMinutes } from "@/lib/time";

function Row({ record }: { record: DayRecord }) {
  const worked = record.inMin !== null && record.outMin !== null ? netMinutes(record.inMin, record.outMin) : 0;
  const late = record.inMin !== null && isLate(record.inMin, SHIFT.start);
  return (
    <View className="min-h-[64px] flex-row items-center gap-inset border-b-hairline border-border">
      <View className="w-[44px] items-center">
        <Text className="font-display text-[22px] leading-[26px] text-foreground">{record.date.getDate()}</Text>
        <Text className="text-[13px] text-muted-foreground">{DAYS_SHORT[record.date.getDay()]}</Text>
      </View>
      <View className="flex-1">
        {record.note === "izin" ? (
          <Text className="text-[17px] text-foreground">Yıllık izin</Text>
        ) : (
          <>
            <Text className="text-[17px] text-foreground" style={{ fontVariant: ["tabular-nums"] }}>
              {clock(record.inMin ?? 0)} – {clock(record.outMin ?? 0)}
            </Text>
            <Text className="text-[13px] text-muted-foreground">{duration(worked)}</Text>
          </>
        )}
      </View>
      {record.note === "izin" ? <Tone kind="primary">İzin</Tone> : late ? <Tone kind="warning">Geç giriş</Tone> : null}
    </View>
  );
}

export default function Records() {
  const pad = useTabPadding();
  const { punches } = useStore();
  const now = useNow("minute");
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const history = buildHistory(today);
  const month = history.filter((h) => h.date.getMonth() === today.getMonth());
  const monthTotal =
    workedMinutes(punches, now.getTime()) +
    month.reduce((sum, h) => sum + (h.inMin !== null && h.outMin !== null ? netMinutes(h.inMin, h.outMin) : 0), 0);
  const lateCount = month.filter((h) => h.inMin !== null && isLate(h.inMin, SHIFT.start)).length;

  return (
    <FlatList
      className="bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ ...readable, ...pad, paddingHorizontal: space.margin }}
      data={history}
      keyExtractor={(item) => item.key}
      renderItem={({ item }) => <Row record={item} />}
      ListHeaderComponent={
        <View className="mb-inset">
          <ScreenTitle>Kayıtlar</ScreenTitle>
          <View className="mt-margin flex-row items-end justify-between">
            <View>
              <Text className="text-[15px] text-muted-foreground">{MONTHS[today.getMonth()]} toplamı</Text>
              <Text className="font-display-bold text-[34px] leading-[42px] text-foreground" style={{ fontVariant: ["tabular-nums"] }}>
                {duration(monthTotal)}
              </Text>
            </View>
            {lateCount > 0 ? <Tone kind="warning">{`${lateCount} geç giriş`}</Tone> : <Tone kind="success">Geç giriş yok</Tone>}
          </View>
        </View>
      }
    />
  );
}
