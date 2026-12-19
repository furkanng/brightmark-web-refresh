import * as Linking from "expo-linking";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Avatar, InfoRow, Tone, type ToneKind } from "@/components/app/parts";
import { Button } from "@/components/ui/Button";
import { EMPLOYEES, type Presence, PRESENCE_LABEL } from "@/lib/data";
import { readable } from "@/lib/layout";
import { space } from "@/lib/theme";

const TONE: Record<Presence, ToneKind> = {
  iceride: "success",
  molada: "warning",
  cikti: "muted",
  gelmedi: "danger",
  izinli: "primary",
  planli: "muted",
};

export default function Person() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const person = EMPLOYEES.find((e) => e.id === id);

  if (!person) {
    return (
      <View className="flex-1 items-center justify-center bg-background p-margin">
        <Text className="text-center text-[17px] text-muted-foreground">Bu kişi bulunamadı.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      className="bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ ...readable, padding: space.margin, paddingBottom: insets.bottom + space.group }}
    >
      <View className="flex-row items-center gap-inset">
        <Avatar name={person.name} size={72} />
        <View className="flex-1 items-start gap-stack">
          <View>
            <Text accessibilityRole="header" className="font-display-bold text-[28px] leading-[34px] text-foreground">
              {person.name}
            </Text>
            <Text className="text-[15px] text-muted-foreground">{person.title}</Text>
          </View>
          <Tone kind={TONE[person.presence]}>{PRESENCE_LABEL[person.presence]}</Tone>
        </View>
      </View>

      <Text accessibilityRole="header" className="mb-item mt-group font-display text-[17px] text-foreground">
        Bugün
      </Text>
      <View className="rounded-card bg-card px-inset">
        <InfoRow label="Giriş" value={person.checkIn ? (person.late ? `${person.checkIn} · geç` : person.checkIn) : "Kayıt yok"} />
        <InfoRow label="Çıkış" value={person.checkOut ?? "Kayıt yok"} />
        <InfoRow label="Okuttuğu yer" value={person.point ?? "Kayıt yok"} last />
      </View>

      <Text accessibilityRole="header" className="mb-item mt-group font-display text-[17px] text-foreground">
        Bilgiler
      </Text>
      <View className="rounded-card bg-card px-inset">
        <InfoRow label="Bölüm" value={person.department} />
        <InfoRow label="İşe başlama" value={person.since} />
        <InfoRow label="Telefon" value={person.phone} last />
      </View>

      <Button className="mt-group min-h-[52px]" onPress={() => void Linking.openURL(`tel:${person.phone.replace(/\s/g, "")}`)}>
        Ara
      </Button>
    </ScrollView>
  );
}
