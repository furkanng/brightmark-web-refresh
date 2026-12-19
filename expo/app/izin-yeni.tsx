import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { DateField, HeaderActions, SegmentedControl } from "@/components/native";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import type { LeaveType } from "@/lib/data";
import { success } from "@/lib/haptics";
import { keyboardScrollProps } from "@/lib/motion";
import { useStore } from "@/lib/store";
import { space } from "@/lib/theme";
import { addDays, daySpan } from "@/lib/time";

export default function NewLeave() {
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const { addLeave } = useStore();
  const [type, setType] = useState<LeaveType>("yillik");
  const [from, setFrom] = useState(() => addDays(new Date(), 1));
  const [to, setTo] = useState(() => addDays(new Date(), 1));
  const [note, setNote] = useState("");
  const days = daySpan(from, to);
  const invalid = days < 1;

  const send = () => {
    if (invalid) return;
    addLeave({ type, from, to, note: note.trim() });
    success();
    toast.show({ message: "İzin talebi gönderildi", symbol: "checkmark.circle.fill" });
    router.back();
  };

  return (
    <ScrollView
      className="bg-background"
      contentInsetAdjustmentBehavior="automatic"
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled"
      {...keyboardScrollProps}
      contentContainerStyle={{ padding: space.margin, paddingBottom: insets.bottom + space.margin, gap: space.inset }}
    >
      <HeaderActions actions={[{ icon: "xmark", label: "Vazgeç", onPress: () => router.back() }]} />
      <SegmentedControl
        options={[
          { label: "Yıllık", value: "yillik" },
          { label: "Mazeret", value: "mazeret" },
          { label: "Rapor", value: "rapor" },
        ]}
        value={type}
        onChange={setType}
      />
      <View className="rounded-card bg-card px-inset py-stack">
        <DateField label="Başlangıç" value={from} onChange={(d) => { setFrom(d); if (d > to) setTo(d); }} />
        <View className="h-hairline bg-border" />
        <DateField label="Bitiş" value={to} onChange={setTo} />
      </View>
      {invalid ? (
        <Text className="text-[15px] text-destructive">Bitiş günü başlangıçtan önce olamaz.</Text>
      ) : (
        <Text className="text-[15px] text-muted-foreground">{days} gün izin istenecek.</Text>
      )}
      <Input accessibilityLabel="Not" placeholder="Not (isteğe bağlı)" value={note} onChangeText={setNote} className="min-h-[52px] text-[17px]" />
      <Button className="min-h-[52px]" disabled={invalid} onPress={send}>
        Talebi gönder
      </Button>
    </ScrollView>
  );
}
