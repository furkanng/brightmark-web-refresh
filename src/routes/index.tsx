import { Link, createFileRoute } from "@tanstack/react-router";
import {
  BellRing,
  Check,
  Coffee,
  MapPin,
  QrCode,
  ShieldCheck,
  Smartphone,
  WifiOff,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

import { SiteShell, TrialCta } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { siteHead } from "@/lib/seo";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () =>
    siteHead(
      "Nova PDKS: QR ile personel giriş-çıkış takibi",
      "Çalışan telefonuyla QR kodu okutur, siz kimin geldiğini anında görürsünüz. Parmak izi yok, cihaz kurulumu yok. 14 gün ücretsiz.",
    ),
  component: HomePage,
});

const steps = [
  { title: "Kodu asın", text: "QR kodunuzu yazdırıp kapıya asın ya da bir ekranda açık bırakın." },
  {
    title: "Çalışan okutsun",
    text: "Telefonunu koda tutar; giriş, çıkış ve mola tek dokunuşla kaydedilir.",
  },
  { title: "Siz izleyin", text: "Kim içeride, kim geç kaldı, kim gelmedi; hepsi tek ekranda." },
];

const features = [
  {
    icon: MapPin,
    title: "Konum kontrolü",
    text: "Kod yalnızca iş yerinin yakınında okutulabilir.",
  },
  {
    icon: WifiOff,
    title: "İnternet yokken de çalışır",
    text: "Kayıt telefonda bekler, bağlantı gelince gönderilir.",
  },
  {
    icon: Coffee,
    title: "Mola takibi",
    text: "Mola haklarını siz belirlersiniz, aşımları sistem gösterir.",
  },
  {
    icon: BellRing,
    title: "Tek onay listesi",
    text: "İzin, fazla mesai ve şüpheli kayıtlar aynı yerde sizi bekler.",
  },
  {
    icon: Smartphone,
    title: "Herkesin kullanabileceği uygulama",
    text: "Büyük düğmeler, az adım. Eğitim gerektirmez.",
  },
  {
    icon: ShieldCheck,
    title: "Parmak izi ve yüz tanıma yok",
    text: "Biyometrik veri toplamadan, yalnızca QR ve konumla çalışır.",
  },
];

function HomePage() {
  return (
    <SiteShell>
      <section className="bg-hero-wash">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:py-24">
          <div>
            <p className="inline-flex rounded-full bg-accent px-3 py-1 text-sm font-semibold text-accent-foreground">
              QR ile personel devam takibi
            </p>
            <h1 className="mt-5 text-4xl leading-[1.08] font-semibold text-foreground sm:text-6xl">
              Kim geldi, kim gelmedi?
              <span className="block text-primary">Tek bakışta.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Çalışanınız telefonuyla kodu okutur, giriş-çıkış kaydı anında önünüze düşer. Kart,
              parmak izi cihazı ya da kurulum yok.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-7 text-base">
                <Link to="/giris" search={{ mod: "kayit" }}>
                  14 gün ücretsiz deneyin
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-7 text-base">
                <Link to="/panel">Örnek paneli gezin</Link>
              </Button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {["Kart bilgisi gerekmez", "5 dakikada kurulum", "iPhone ve Android"].map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check className="size-4 text-success" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md pb-10 lg:max-w-none" aria-hidden="true">
            <div className="rounded-3xl border bg-card p-5 shadow-soft">
              <p className="text-sm font-semibold text-foreground">Bugün · 14:20</p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  ["İçeride", "8", "text-success"],
                  ["Geç kaldı", "2", "text-warning"],
                  ["Gelmedi", "1", "text-destructive"],
                ].map(([label, value, color]) => (
                  <div key={label} className="rounded-xl bg-muted p-3">
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className={`font-display text-3xl font-semibold ${color}`}>{value}</p>
                  </div>
                ))}
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {[
                  ["Ayşe Yılmaz", "07:54 giriş", "bg-success"],
                  ["Ali Çelik", "27 dk geç", "bg-chart-3"],
                  ["Zeynep Kaya", "molada", "bg-primary"],
                ].map(([name, note, dot]) => (
                  <li key={name} className="flex items-center gap-2 rounded-xl border px-3 py-2">
                    <span className={`size-2 rounded-full ${dot}`} />
                    <span className="font-medium text-foreground">{name}</span>
                    <span className="ml-auto text-muted-foreground">{note}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="absolute right-2 -bottom-2 w-40 rounded-[1.75rem] border-4 border-foreground bg-card p-3 shadow-soft sm:right-6">
              <div className="rounded-xl bg-muted p-2">
                <QRCodeSVG value="https://novapdks.com" size={120} className="h-auto w-full" />
              </div>
              <p className="mt-2 flex items-center justify-center gap-1 rounded-lg bg-success-soft py-1.5 text-xs font-bold text-success">
                <Check className="size-3.5" /> Giriş yapıldı
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">Üç adımda başlayın</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border bg-card p-6 shadow-soft">
              <span className="bg-brand-gradient inline-flex size-10 items-center justify-center rounded-xl font-display text-lg font-semibold text-primary-foreground">
                {index + 1}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-foreground">{step.title}</h3>
              <p className="mt-1 text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-foreground text-background">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-xl text-3xl font-semibold sm:text-4xl">
              Karmaşık ekranlar yok. İhtiyacınız olan her şey var.
            </h2>
            <Link
              to="/ozellikler"
              className="shrink-0 font-semibold text-primary-glow hover:underline"
            >
              Tüm özellikler →
            </Link>
          </div>
          <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <li key={feature.title} className="flex gap-4">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-background/10 text-primary-glow">
                  <feature.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-0.5 text-sm opacity-75">{feature.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-4 pt-16 sm:px-6 md:grid-cols-2">
        <div className="rounded-2xl border bg-card p-6 shadow-soft">
          <QrCode className="size-7 text-primary" aria-hidden="true" />
          <h2 className="mt-3 text-2xl font-semibold text-foreground">
            Kafe de olsanız, fabrika da
          </h2>
          <p className="mt-2 text-muted-foreground">
            Basılı tek bir kodla başlayabilir, isterseniz ekranda 30 saniyede bir yenilenen koda
            geçebilirsiniz.
          </p>
        </div>
        <div className="rounded-2xl border bg-card p-6 shadow-soft">
          <p className="font-display text-4xl font-semibold text-primary">299 ₺</p>
          <h2 className="mt-1 text-2xl font-semibold text-foreground">Aylık başlayan fiyatlar</h2>
          <p className="mt-2 text-muted-foreground">
            10 çalışana kadar. Büyüdükçe paketinizi yükseltirsiniz.{" "}
            <Link to="/fiyatlar" className="font-semibold text-primary hover:underline">
              Paketleri karşılaştırın →
            </Link>
          </p>
        </div>
      </section>

      <TrialCta />
    </SiteShell>
  );
}
