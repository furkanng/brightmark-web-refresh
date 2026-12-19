import { createFileRoute } from "@tanstack/react-router";
import { WifiOff } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useState } from "react";
import { z } from "zod";

import logo from "@/assets/nova-pdks-mark.png.asset.json";
import { COMPANY } from "@/lib/demo-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/kiosk")({
  validateSearch: z.object({ nokta: z.string().optional(), ad: z.string().optional() }),
  head: () =>
    pageHead("QR Ekranı", "Giriş noktasında açık duran, kendiliğinden yenilenen QR kodu."),
  component: KioskPage,
});

const ROTATION_SECONDS = 30;

function KioskPage() {
  const { nokta = "q1", ad = "Ana Giriş" } = Route.useSearch();
  // The clock and the code depend on the device time, so they render only in the browser.
  const [now, setNow] = useState<Date | null>(null);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    setNow(new Date());
    setOnline(navigator.onLine);
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  const seconds = now ? Math.floor(now.getTime() / 1000) : 0;
  const windowNo = Math.floor(seconds / ROTATION_SECONDS);
  const remaining = ROTATION_SECONDS - (seconds % ROTATION_SECONDS);

  return (
    <div className="flex min-h-screen flex-col bg-foreground text-background">
      <header className="flex items-center justify-between gap-4 px-6 py-5 sm:px-10">
        <div className="flex items-center gap-3">
          <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-background">
            <img src={logo.url} alt="" width={36} height={36} className="size-9" />
          </span>
          <div>
            <p className="font-display text-xl leading-tight font-semibold">{COMPANY.name}</p>
            <p className="text-sm opacity-70">{ad}</p>
          </div>
        </div>
        <p
          className="font-display text-4xl font-semibold tabular-nums sm:text-5xl"
          data-testid="kiosk-clock"
        >
          {now ? now.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }) : "--:--"}
        </p>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 pb-10 text-center">
        {online ? (
          <>
            <h1 className="text-3xl font-semibold sm:text-5xl">Telefonunuzla kodu okutun</h1>
            <div className="mt-8 rounded-[2rem] bg-background p-6 shadow-soft sm:p-8">
              {now ? (
                <QRCodeSVG
                  value={`nova-pdks:${nokta}:${windowNo}`}
                  size={360}
                  className="size-[min(60vw,45vh)] max-h-[420px] max-w-[420px]"
                  data-testid="kiosk-qr"
                />
              ) : (
                <div className="size-[min(60vw,45vh)] max-h-[420px] max-w-[420px] rounded-xl bg-muted" />
              )}
            </div>
            <div className="mt-8 w-full max-w-sm">
              <div className="h-2 overflow-hidden rounded-full bg-background/15">
                <div
                  className="h-full rounded-full bg-primary-glow transition-[width] duration-1000 ease-linear"
                  style={{ width: `${(remaining / ROTATION_SECONDS) * 100}%` }}
                />
              </div>
              <p className="mt-3 text-lg opacity-80" aria-live="off">
                Kod {now ? remaining : ROTATION_SECONDS} saniye sonra yenilenir
              </p>
            </div>
          </>
        ) : (
          <div role="alert" className="max-w-lg">
            <WifiOff className="mx-auto size-20 text-primary-glow" aria-hidden="true" />
            <h1 className="mt-6 text-4xl font-semibold sm:text-5xl">Bağlantı yok</h1>
            <p className="mt-3 text-xl opacity-80">
              Kod şu an gösterilemiyor. İnterneti kontrol edin ya da basılı yedek kodu kullanın.
            </p>
          </div>
        )}
      </main>
      <p className="px-6 pb-4 text-center text-sm opacity-60">
        Örnek ekran · Gerçek giriş-çıkış kaydı oluşturmaz
      </p>
    </div>
  );
}
