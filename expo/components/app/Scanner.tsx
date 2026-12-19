import { requireOptionalNativeModule } from "expo";
import * as Linking from "expo-linking";
import { Platform, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { radius, useThemeColors } from "@/lib/theme";

import { Icon } from "./parts";

// The camera is native code: a phone shell built before it was added has no module, and importing it there would
// close the app at launch. Quick view has its own browser camera.
const available = Platform.OS === "web" || requireOptionalNativeModule("ExpoCamera") != null;
const camera = available ? (require("expo-camera") as typeof import("expo-camera")) : null;

function Notice({ title, body, action }: { title: string; body: string; action?: { label: string; onPress: () => void } }) {
  const c = useThemeColors();
  return (
    <View className="flex-1 items-center justify-center gap-stack p-margin">
      <Icon name="camera" size={34} color={c.mutedForeground} />
      <Text className="text-center font-display text-[17px] text-foreground">{title}</Text>
      <Text className="text-center text-[15px] text-muted-foreground">{body}</Text>
      {action ? (
        <Button className="mt-item self-stretch" onPress={action.onPress}>
          {action.label}
        </Button>
      ) : null}
    </View>
  );
}

function Live({ onCode, paused }: { onCode: (data: string) => void; paused: boolean }) {
  const { CameraView, useCameraPermissions } = camera!;
  const [permission, request] = useCameraPermissions();

  if (!permission) return <View className="flex-1 bg-muted" />;
  if (!permission.granted) {
    return permission.canAskAgain ? (
      <Notice
        title="Kodu okutmak için kamera gerekir"
        body="Kamera yalnızca kapıdaki kodu okumak için açılır; fotoğraf veya video kaydedilmez."
        action={{ label: "Devam", onPress: () => void request() }}
      />
    ) : (
      <Notice
        title="Kamera izni kapalı"
        body="Kodu okutabilmek için telefon ayarlarından Nova PDKS'ye kamera izni verin."
        action={Platform.OS === "web" ? undefined : { label: "Ayarları aç", onPress: () => void Linking.openSettings() }}
      />
    );
  }
  return (
    <CameraView
      style={{ flex: 1 }}
      facing="back"
      barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
      onBarcodeScanned={paused ? undefined : ({ data }) => onCode(data)}
    />
  );
}

/** The camera window for the door code, with a plain reason whenever it cannot open. */
export function Scanner({ onCode, paused }: { onCode: (data: string) => void; paused: boolean }) {
  const c = useThemeColors();
  return (
    <View style={{ aspectRatio: 1, borderRadius: radius.hero, overflow: "hidden", backgroundColor: c.muted }}>
      {camera ? (
        <Live onCode={onCode} paused={paused} />
      ) : (
        <Notice title="Kamera bu sürümde hazır değil" body="Uygulama güncellendiğinde kamera açılacak." />
      )}
    </View>
  );
}
