import { Redirect } from "expo-router";
import { View } from "react-native";

import { useStore } from "@/lib/store";

export default function Start() {
  const { ready, role } = useStore();
  // The ground alone for the few milliseconds it takes to read who was signed in.
  if (!ready) return <View className="flex-1 bg-background" />;
  if (role === "calisan") return <Redirect href="/bugun" />;
  if (role === "yonetici") return <Redirect href="/ozet" />;
  return <Redirect href="/giris" />;
}
