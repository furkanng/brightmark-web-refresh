import { Image } from "expo-image";
import { router } from "expo-router";
import { ScrollView, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { ADMIN, COMPANY, EMPLOYEES, ME, SHIFT } from "@/lib/data";
import { readable } from "@/lib/layout";
import { type Role, useStore } from "@/lib/store";
import { space } from "@/lib/theme";
import { clock } from "@/lib/time";

import { Avatar, InfoRow, ScreenTitle, useTabPadding } from "./parts";

export function AccountScreen({ role }: { role: Role }) {
  const pad = useTabPadding();
  const toast = useToast();
  const { signOut, reset } = useStore();
  const person = role === "calisan" ? ME : ADMIN;

  return (
    <ScrollView
      className="bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ ...readable, ...pad, paddingHorizontal: space.margin }}
    >
      <ScreenTitle>Hesap</ScreenTitle>
      <View className="mt-margin flex-row items-center gap-inset">
        <Avatar name={person.name} size={64} />
        <View className="flex-1">
          <Text className="font-display text-[22px] leading-[28px] text-foreground">{person.name}</Text>
          <Text className="text-[15px] text-muted-foreground">{person.title}</Text>
        </View>
      </View>

      <View className="mt-group rounded-card bg-card px-inset">
        <InfoRow label="Firma" value={COMPANY.name} />
        {role === "calisan" ? (
          <>
            <InfoRow label="Bölüm" value={ME.department} />
            <InfoRow label="Vardiya" value={`${clock(SHIFT.start)} – ${clock(SHIFT.end)}`} />
            <InfoRow label="Telefon" value={ME.phone} />
            <InfoRow label="Bu telefon" value="Hesabınıza eşleştirildi" last />
          </>
        ) : (
          <>
            <InfoRow label="Paket" value={COMPANY.plan} />
            <InfoRow label="Çalışan" value={`${EMPLOYEES.length} kişi`} last />
          </>
        )}
      </View>

      <View className="mt-group gap-item">
        <Button
          variant="tinted"
          className="min-h-[52px]"
          onPress={() => {
            reset();
            toast.show({ message: "Örnek veriler baştan yüklendi" });
          }}
        >
          Örnek verileri sıfırla
        </Button>
        <Button
          variant="ghost"
          className="min-h-[52px]"
          onPress={() => {
            signOut();
            router.replace("/giris");
          }}
        >
          Çıkış yap
        </Button>
      </View>

      <View className="mt-pause flex-row items-center justify-center gap-stack">
        <Image source={require("../../assets/logo.png")} style={{ width: 24, height: 24 }} contentFit="contain" />
        <Text className="font-display text-[15px] text-muted-foreground">Nova PDKS</Text>
      </View>
    </ScrollView>
  );
}
