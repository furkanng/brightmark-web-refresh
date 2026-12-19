import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Avatar, Icon } from "@/components/app/parts";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ADMIN, COMPANY, ME } from "@/lib/data";
import { readable } from "@/lib/layout";
import { type Role, useStore } from "@/lib/store";
import { space, useThemeColors } from "@/lib/theme";

function SampleAccount({ name, detail, onPress, last }: { name: string; detail: string; onPress: () => void; last?: boolean }) {
  const c = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${detail} olarak gir: ${name}`}
      onPress={onPress}
      className={`min-h-[64px] flex-row items-center gap-item px-inset active:bg-secondary ${last ? "" : "border-b-hairline border-border"}`}
    >
      <Avatar name={name} />
      <View className="flex-1">
        <Text className="text-[17px] text-foreground">{name}</Text>
        <Text className="text-[13px] text-muted-foreground">{detail}</Text>
      </View>
      <Icon name="chevron.right" size={18} color={c.mutedForeground} />
    </Pressable>
  );
}

export default function SignIn() {
  const insets = useSafeAreaInsets();
  const { signIn } = useStore();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const enter = (role: Role) => {
    signIn(role);
    router.replace(role === "calisan" ? "/bugun" : "/ozet");
  };
  const submit = () => {
    if (phone.replace(/\D/g, "").length < 10) return setError("Telefon numaranızı başında 0 olmadan, 10 haneli yazın.");
    if (!password) return setError("Şifrenizi yazın.");
    setError("");
    enter("calisan");
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView
        className="bg-background"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          ...readable,
          paddingTop: insets.top + space.pause,
          paddingBottom: insets.bottom + space.group,
          paddingHorizontal: space.margin,
        }}
      >
        <Image source={require("../assets/logo.png")} style={{ width: 72, height: 72 }} contentFit="contain" accessibilityLabel="Nova PDKS logosu" />
        <Text accessibilityRole="header" className="mt-inset font-display-bold text-[34px] leading-[42px] text-foreground" style={{ letterSpacing: -0.5 }}>
          Nova PDKS
        </Text>
        <Text className="mt-inline text-[17px] leading-[22px] text-muted-foreground">Giriş ve çıkışınızı telefonunuzla kaydedin.</Text>

        <View className="mt-group gap-item">
          <Input
            accessibilityLabel="Telefon"
            placeholder="Telefon"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            textContentType="telephoneNumber"
            autoComplete="tel"
            className="min-h-[52px] text-[17px]"
          />
          <Input
            accessibilityLabel="Şifre"
            placeholder="Şifre"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            textContentType="password"
            autoComplete="current-password"
            onSubmitEditing={submit}
            className="min-h-[52px] text-[17px]"
          />
          {error ? <Text className="text-[15px] text-destructive">{error}</Text> : null}
          <Button className="min-h-[52px]" onPress={submit}>
            Giriş yap
          </Button>
        </View>

        <Text accessibilityRole="header" className="mb-item mt-group font-display text-[17px] text-foreground">
          Örnek hesaplar
        </Text>
        <View className="overflow-hidden rounded-card bg-card">
          <SampleAccount name={ME.name} detail={`Çalışan · ${COMPANY.name}`} onPress={() => enter("calisan")} />
          <SampleAccount name={ADMIN.name} detail={`Yönetici · ${COMPANY.name}`} onPress={() => enter("yonetici")} last />
        </View>
        <Text className="mt-item text-[13px] text-muted-foreground">Bu örnekte şifre denetlenmez; bilgiler örnektir.</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
