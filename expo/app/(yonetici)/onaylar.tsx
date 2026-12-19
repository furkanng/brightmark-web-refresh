import { useState } from "react";
import { FlatList, Text, View } from "react-native";

import { Avatar, ScreenTitle, Tone, useTabPadding } from "@/components/app/parts";
import { SegmentedControl } from "@/components/native";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import type { Approval, LeaveStatus } from "@/lib/data";
import { tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { useStore } from "@/lib/store";
import { space } from "@/lib/theme";

export default function Approvals() {
  const pad = useTabPadding();
  const toast = useToast();
  const { approvals, decide } = useStore();
  const [view, setView] = useState<"bekleyen" | "sonuclanan">("bekleyen");
  const shown = approvals.filter((a) => (view === "bekleyen" ? a.status === "bekliyor" : a.status !== "bekliyor"));

  const act = (item: Approval, status: LeaveStatus) => {
    decide(item.id, status);
    tick();
    toast.show({
      message: `${item.who}: ${status === "onaylandi" ? "onaylandı" : "reddedildi"}`,
      action: { label: "Geri al", onPress: () => decide(item.id, "bekliyor") },
    });
  };

  return (
    <FlatList
      className="bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ ...readable, ...pad, paddingHorizontal: space.margin, gap: space.item }}
      data={shown}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <View className="mb-stack gap-margin">
          <ScreenTitle>Onaylar</ScreenTitle>
          <SegmentedControl
            options={[
              { label: "Bekleyen", value: "bekleyen" },
              { label: "Sonuçlanan", value: "sonuclanan" },
            ]}
            value={view}
            onChange={setView}
          />
        </View>
      }
      renderItem={({ item }) => (
        <View className="rounded-card bg-card p-inset">
          <View className="flex-row items-center gap-item">
            <Avatar name={item.who} />
            <View className="flex-1">
              <Text className="text-[17px] text-foreground">{item.who}</Text>
              <Text className="text-[13px] text-muted-foreground">{item.kind}</Text>
            </View>
            {item.status === "bekliyor" ? null : (
              <Tone kind={item.status === "onaylandi" ? "success" : "danger"}>{item.status === "onaylandi" ? "Onaylandı" : "Reddedildi"}</Tone>
            )}
          </View>
          <Text className="mt-item text-[15px] leading-[20px] text-foreground">{item.detail}</Text>
          {item.status === "bekliyor" ? (
            <View className="mt-inset flex-row gap-item">
              <Button variant="tinted" className="min-h-[48px] flex-1" accessibilityLabel={`${item.who} talebini reddet`} onPress={() => act(item, "reddedildi")}>
                Reddet
              </Button>
              <Button className="min-h-[48px] flex-1" accessibilityLabel={`${item.who} talebini onayla`} onPress={() => act(item, "onaylandi")}>
                Onayla
              </Button>
            </View>
          ) : null}
        </View>
      )}
      ListEmptyComponent={
        <Text className="py-group text-center text-[15px] text-muted-foreground">
          {view === "bekleyen" ? "Bekleyen talep yok. Yeni talepler burada görünür." : "Sonuçlanan talepler burada görünür."}
        </Text>
      }
    />
  );
}
