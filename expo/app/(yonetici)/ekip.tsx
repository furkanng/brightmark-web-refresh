import { router } from "expo-router";
import { useState } from "react";
import { FlatList, KeyboardAvoidingView, Platform, Pressable, Text, View } from "react-native";

import { Avatar, ScreenTitle, Tone, type ToneKind, useTabPadding } from "@/components/app/parts";
import { Input } from "@/components/ui/Input";
import { EMPLOYEES, type Presence, PRESENCE_LABEL } from "@/lib/data";
import { readable } from "@/lib/layout";
import { space } from "@/lib/theme";

const PRESENCE_TONE: Record<Presence, ToneKind> = {
  iceride: "success",
  molada: "warning",
  cikti: "muted",
  gelmedi: "danger",
  izinli: "primary",
  planli: "muted",
};

const fold = (text: string) => text.toLocaleLowerCase("tr-TR");

export default function Team() {
  const pad = useTabPadding();
  const [query, setQuery] = useState("");
  const q = fold(query.trim());
  const shown = q ? EMPLOYEES.filter((e) => fold(`${e.name} ${e.department} ${e.title}`).includes(q)) : EMPLOYEES;

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <FlatList
        className="bg-background"
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ ...readable, ...pad, paddingHorizontal: space.margin }}
        data={shown}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View className="mb-stack gap-margin">
            <ScreenTitle caption={`${EMPLOYEES.length} kişi`}>Ekip</ScreenTitle>
            <Input
              accessibilityLabel="Ekipte ara"
              placeholder="İsim veya bölüm ara"
              value={query}
              onChangeText={setQuery}
              autoCorrect={false}
              clearButtonMode="while-editing"
              className="min-h-[48px] text-[17px]"
            />
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push(`/kisi/${item.id}`)}
            className="min-h-[64px] flex-row items-center gap-item border-b-hairline border-border active:bg-secondary"
          >
            <Avatar name={item.name} />
            <View className="flex-1">
              <Text className="text-[17px] text-foreground">{item.name}</Text>
              <Text className="text-[13px] text-muted-foreground">{item.department}</Text>
            </View>
            <Tone kind={PRESENCE_TONE[item.presence]}>{item.presence === "planli" ? "Sonraki vardiya" : PRESENCE_LABEL[item.presence]}</Tone>
          </Pressable>
        )}
        ListEmptyComponent={<Text className="py-group text-center text-[15px] text-muted-foreground">“{query.trim()}” ile eşleşen kimse yok.</Text>}
      />
    </KeyboardAvoidingView>
  );
}
