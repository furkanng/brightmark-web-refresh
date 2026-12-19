import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import Animated, { ZoomIn } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/app/parts";
import { Scanner } from "@/components/app/Scanner";
import { Button } from "@/components/ui/Button";
import { COMPANY } from "@/lib/data";
import { success } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { useReduceMotion } from "@/lib/motion";
import { useStore } from "@/lib/store";
import { radius, space, useBrand, useDepth } from "@/lib/theme";
import { clockOf, duration, isInside, type Punch, workedMinutes } from "@/lib/time";

/** The ending: the new stamp on the card, said once. */
function Stamped({ entry, worked }: { entry: Punch; worked: number }) {
  const b = useBrand();
  const depth = useDepth();
  const reduceMotion = useReduceMotion();
  const out = entry.kind === "cikis";
  return (
    <View className="gap-group">
      <View style={[{ backgroundColor: b.timeCard, borderRadius: radius.hero, padding: 20, alignItems: "center" }, depth]}>
        <Text style={{ color: b.onTimeCardMuted, fontSize: 15 }}>{entry.point}</Text>
        <Animated.View entering={reduceMotion ? undefined : ZoomIn.springify().dampingRatio(0.8).duration(400)} style={{ marginTop: 20 }}>
          <View
            style={{
              borderWidth: 2,
              borderColor: b.live,
              borderRadius: 14,
              paddingHorizontal: 20,
              paddingVertical: 8,
              transform: [{ rotate: "-3deg" }],
              alignItems: "center",
            }}
          >
            <Text style={{ color: b.live, fontFamily: "Outfit_600SemiBold", fontSize: 17 }}>{out ? "Çıkış yapıldı" : "Giriş yapıldı"}</Text>
            <Text style={{ color: b.onTimeCard, fontFamily: "Outfit_700Bold", fontSize: 64, lineHeight: 76, fontVariant: ["tabular-nums"] }}>
              {clockOf(entry.at)}
            </Text>
          </View>
        </Animated.View>
        <Text style={{ color: b.onTimeCard, fontSize: 17, marginTop: 24, textAlign: "center" }}>
          {out ? `Bugün ${duration(worked)} çalıştınız.` : "İyi çalışmalar."}
        </Text>
        <View className="mt-margin flex-row items-center gap-stack">
          <Image source={require("../assets/logo.png")} style={{ width: 20, height: 20 }} contentFit="contain" />
          <Text style={{ color: b.onTimeCardMuted, fontFamily: "Outfit_600SemiBold", fontSize: 15 }}>Nova PDKS</Text>
        </View>
      </View>
      <Button className="min-h-[52px]" onPress={() => router.back()}>
        Tamam
      </Button>
    </View>
  );
}

export default function Scan() {
  const insets = useSafeAreaInsets();
  const b = useBrand();
  const { punches, punch } = useStore();
  const [entry, setEntry] = useState<Punch | null>(null);
  const next = isInside(punches) ? "Çıkış" : "Giriş";

  const record = () => {
    if (entry) return;
    setEntry(punch(COMPANY.point));
    success();
  };

  return (
    <ScrollView
      className="bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ ...readable, padding: space.margin, paddingBottom: insets.bottom + space.margin }}
    >
      {entry ? (
        <Stamped entry={entry} worked={workedMinutes(punches, entry.at)} />
      ) : (
        <View className="gap-margin">
          <Scanner onCode={record} paused={false} />
          <View className="flex-row items-start gap-item">
            <Icon name="qrcode" size={22} color={b.success} />
            <Text className="flex-1 text-[17px] leading-[22px] text-foreground">
              {next} için kapıdaki ekranda görünen kodu çerçeveye getirin.
            </Text>
          </View>
          <View className="gap-stack">
            <Button variant="tinted" className="min-h-[52px]" onPress={record}>
              Örnek kodu okut
            </Button>
            <Text className="text-center text-[13px] text-muted-foreground">Örnek uygulama: kod okutulmuş gibi kaydeder.</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
}
