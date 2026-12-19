import { Pressable, Text, View } from "react-native";

import { useNow } from "@/components/native";
import { SHIFT } from "@/lib/data";
import { radius, useBrand, useDepth } from "@/lib/theme";
import { clock, clockOf, isInside, type Punch, workedMinutes } from "@/lib/time";

import { Icon } from "./parts";

/** A time pressed onto the card, like the print of a punch clock. */
export function Stamp({ label, time, tilt, live }: { label: string; time: string | null; tilt: number; live?: boolean }) {
  const b = useBrand();
  return (
    <View className="flex-1 gap-inline" accessible accessibilityLabel={`${label} ${time ?? "henüz yok"}`}>
      <Text style={{ color: b.onTimeCardMuted, fontSize: 13 }}>{label}</Text>
      <View
        style={{
          alignSelf: "flex-start",
          borderWidth: 1.5,
          borderStyle: time ? "solid" : "dashed",
          borderColor: time ? (live ? b.live : b.onTimeCard) : b.timeCardLine,
          borderRadius: 8,
          paddingHorizontal: 10,
          paddingVertical: 4,
          transform: [{ rotate: time ? `${tilt}deg` : "0deg" }],
        }}
      >
        <Text
          style={{
            color: time ? (live ? b.live : b.onTimeCard) : b.onTimeCardMuted,
            fontFamily: "Outfit_600SemiBold",
            fontSize: 22,
            lineHeight: 28,
            fontVariant: ["tabular-nums"],
          }}
        >
          {time ?? "––:––"}
        </Text>
      </View>
    </View>
  );
}

function Figure({ minutes }: { minutes: number }) {
  const b = useBrand();
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const big = { color: b.onTimeCard, fontFamily: "Outfit_700Bold", fontSize: 56, lineHeight: 64, fontVariant: ["tabular-nums" as const] };
  const unit = { color: b.onTimeCardMuted, fontFamily: "Outfit_500Medium", fontSize: 22, lineHeight: 64, marginLeft: 4, marginRight: 12 };
  return (
    <View style={{ flexDirection: "row", alignItems: "baseline" }} accessible accessibilityLabel={`${h} saat ${m} dakika`}>
      {h > 0 ? (
        <>
          <Text style={big}>{h}</Text>
          <Text style={unit}>sa</Text>
        </>
      ) : null}
      <Text style={big}>{m}</Text>
      <Text style={unit}>dk</Text>
    </View>
  );
}

/** The day as a time card: where it stands, the two stamps, and the control that makes the next one. */
export function TimeCard({ punches, onScan }: { punches: readonly Punch[]; onScan: () => void }) {
  const b = useBrand();
  const depth = useDepth();
  const now = useNow("minute");
  const inside = isInside(punches);
  const firstIn = punches.find((p) => p.kind === "giris");
  const lastOut = inside ? undefined : [...punches].reverse().find((p) => p.kind === "cikis");
  const worked = workedMinutes(punches, now.getTime());
  const status = inside ? "İçeridesiniz" : firstIn ? "Bugün çıkış yaptınız" : "Henüz giriş yapmadınız";

  return (
    <View style={[{ backgroundColor: b.timeCard, borderRadius: radius.hero, padding: 20 }, depth]}>
      <View className="flex-row items-center justify-between">
        <Text style={{ color: b.onTimeCardMuted, fontSize: 13 }}>{SHIFT.name}</Text>
        <Text style={{ color: b.onTimeCardMuted, fontSize: 13, fontVariant: ["tabular-nums"] }}>
          {clock(SHIFT.start)} – {clock(SHIFT.end)}
        </Text>
      </View>

      <View className="mt-inset flex-row items-center gap-stack">
        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: inside ? b.live : b.onTimeCardMuted }} />
        <Text style={{ color: b.onTimeCard, fontSize: 15, fontWeight: "600" }}>{status}</Text>
      </View>

      {firstIn ? (
        <Figure minutes={worked} />
      ) : (
        <Text style={{ color: b.onTimeCard, fontFamily: "Outfit_700Bold", fontSize: 34, lineHeight: 64 }}>Giriş bekleniyor</Text>
      )}

      <View style={{ height: 1, backgroundColor: b.timeCardLine, marginTop: 8, marginBottom: 16 }} />

      <View className="flex-row gap-inset">
        <Stamp label="Giriş" time={firstIn ? clockOf(firstIn.at) : null} tilt={-2} live={inside} />
        <Stamp label="Çıkış" time={lastOut ? clockOf(lastOut.at) : null} tilt={1.5} />
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={onScan}
        className="mt-margin min-h-[56px] flex-row items-center justify-center gap-stack active:opacity-80"
        style={{ backgroundColor: b.onTimeCard, borderRadius: radius.control }}
      >
        <Icon name="qrcode" size={22} color={b.timeCard} />
        <Text style={{ color: b.timeCard, fontSize: 17, fontWeight: "700" }}>{inside ? "Çıkış için QR okut" : "Giriş için QR okut"}</Text>
      </Pressable>
    </View>
  );
}
