import { Link, createFileRoute } from "@tanstack/react-router";
import { MonitorSmartphone, Plus, RefreshCw } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { PageHeader, Panel, Tone } from "@/components/panel-ui";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { QR_MODES, type QrMode } from "@/lib/demo-data";
import { usePanel } from "@/lib/panel-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/panel/qr-noktalari")({
  head: () => pageHead("QR Noktaları", "Çalışanların okuttuğu giriş-çıkış noktaları ve ekranları."),
  component: QrPointsPage,
});

const RADII = [50, 75, 100, 150, 200];
const MODES = Object.keys(QR_MODES) as QrMode[];

function QrPointsPage() {
  const { qrPoints, updateQrPoint } = usePanel();

  return (
    <>
      <PageHeader
        title="QR Noktaları"
        description="Çalışanlar bu noktalardaki kodu okutarak giriş, çıkış ve mola kaydı yapar."
        actions={<NewPointDialog />}
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {qrPoints.map((point) => (
          <Panel key={point.id} className="flex flex-col p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="truncate text-lg font-semibold text-foreground">{point.name}</h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {QR_MODES[point.mode].label} kod · {point.radius} m içinde geçerli
                </p>
              </div>
              <div className="shrink-0 rounded-lg border bg-card p-1.5">
                <QRCodeSVG value={`nova-pdks:${point.id}:${point.codeRenewed}`} size={56} />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {point.screen === "online" ? <Tone tone="success">{point.screenNote}</Tone> : null}
              {point.screen === "none" ? <Tone tone="neutral">{point.screenNote}</Tone> : null}
              <Tone tone="info">Bugün {point.scansToday} okutma</Tone>
            </div>
            {point.screen === "offline" ? (
              <p className="mt-3 rounded-xl bg-warning-soft px-3 py-2 text-sm text-warning">
                {point.screenNote}. Ekranın internetini ve fişini kontrol edin.
              </p>
            ) : null}

            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              {point.mode === "static" ? (
                <Button variant="outline" size="sm" onClick={() => window.print()}>
                  Kodu yazdır
                </Button>
              ) : (
                <Button asChild variant="outline" size="sm">
                  <Link to="/kiosk">
                    <MonitorSmartphone aria-hidden="true" />
                    Ekranı aç
                  </Link>
                </Button>
              )}
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <RefreshCw aria-hidden="true" />
                    Kodu yenile
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>{point.name} kodu yenilensin mi?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Eski basılı kod hemen geçersiz olur; yeni kodu yazdırıp asmanız gerekir. Kodun
                      fotoğrafı dışarı çıktıysa bunu kullanın.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Vazgeç</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => {
                        updateQrPoint(point.id, { codeRenewed: `yenilendi-${Date.now()}` });
                        toast.success(`${point.name} kodu yenilendi`);
                      }}
                    >
                      Evet, yenile
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}

function NewPointDialog() {
  const { addQrPoint } = usePanel();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [mode, setMode] = useState<QrMode>("static");
  const [radius, setRadius] = useState(100);
  const [error, setError] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) return setError("Noktaya bir ad verin.");
    addQrPoint({
      id: `q-${Date.now()}`,
      name: trimmed,
      mode,
      radius,
      scansToday: 0,
      screen: mode === "static" ? "none" : "offline",
      screenNote: mode === "static" ? "Basılı kod" : "Ekran henüz bağlanmadı",
      codeRenewed: mode === "static" ? "bugün" : "30 saniyede bir",
    });
    toast.success(`${trimmed} eklendi`);
    setOpen(false);
    setName("");
    setMode("static");
    setRadius(100);
    setError("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus aria-hidden="true" />
          Yeni nokta
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={submit} className="space-y-5">
          <DialogHeader>
            <DialogTitle>Yeni QR noktası</DialogTitle>
            <DialogDescription>Üç kısa soru, sonra kodunuz hazır.</DialogDescription>
          </DialogHeader>
          <div className="space-y-1.5">
            <Label htmlFor="point-name">1. Bu nokta nerede?</Label>
            <Input
              id="point-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Örn. Arka Kapı"
            />
          </div>
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">2. Kod nasıl olsun?</legend>
            <RadioGroup value={mode} onValueChange={(value) => setMode(value as QrMode)}>
              {MODES.map((key) => (
                <Label
                  key={key}
                  htmlFor={`mode-${key}`}
                  className="flex cursor-pointer items-start gap-3 rounded-xl border p-3 font-normal has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-accent/60"
                >
                  <RadioGroupItem id={`mode-${key}`} value={key} className="mt-0.5" />
                  <span>
                    <span className="block font-semibold text-foreground">{QR_MODES[key].label}</span>
                    <span className="block text-sm leading-snug text-muted-foreground">
                      {QR_MODES[key].description}
                    </span>
                  </span>
                </Label>
              ))}
            </RadioGroup>
          </fieldset>
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">3. Kaç metre uzaktan okutulabilsin?</legend>
            <div className="flex flex-wrap gap-2">
              {RADII.map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={radius === value}
                  onClick={() => setRadius(value)}
                  className="cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                >
                  {value} m
                </button>
              ))}
            </div>
          </fieldset>
          {error ? (
            <p role="alert" className="text-sm font-medium text-destructive">
              {error}
            </p>
          ) : null}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Vazgeç
            </Button>
            <Button type="submit">Noktayı oluştur</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
