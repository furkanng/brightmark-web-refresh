import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { SiteShell, TrialCta } from "@/components/site-shell";
import { siteHead } from "@/lib/seo";

export const Route = createFileRoute("/ozellikler")({
  head: () =>
    siteHead(
      "Özellikler · Nova PDKS",
      "QR ve konumla giriş-çıkış, mola takibi, izin ve fazla mesai onayı, vardiya planı ve raporlar.",
    ),
  component: FeaturesPage,
});

const groups = [
  {
    title: "Çalışan için",
    lead: "Telefonu olan herkes kullanabilir.",
    items: [
      "Kodu okut, giriş ya da çıkış kaydı tamam",
      "Bir kez giriş yapılır, uygulama hep açık kalır",
      "İnternet yokken okutulan kayıt sonra gönderilir",
      "Mola süresi geri sayımla ekranda görünür",
      "İzin talebi ve belge yükleme telefondan",
    ],
  },
  {
    title: "Yönetici için",
    lead: "Günün özeti ve bekleyen işler tek ekranda.",
    items: [
      "Kim içeride, kim geç kaldı, kim gelmedi",
      "İzin, fazla mesai ve yeni çalışan onayları tek listede",
      "Eksik kaydı gerekçesiyle düzeltme; ilk kayıt silinmez",
      "Haftalık vardiya planı",
      "Devam, geç kalma, fazla mesai ve mola raporları",
    ],
  },
  {
    title: "Güven için",
    lead: "Kayıtlar doğru yerde ve doğru saatte.",
    items: [
      "Kod yalnızca iş yerinin yakınında geçerli",
      "Ekranda 30 saniyede bir yenilenen kod seçeneği",
      "Telefon saati değiştirilse bile gerçek saat hesaplanır",
      "Sahte konum ve saat uyuşmazlığı incelemeye düşer",
      "Parmak izi ve yüz tanıma kullanılmaz",
    ],
  },
];

function FeaturesPage() {
  return (
    <SiteShell>
      <section className="bg-hero-wash">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <h1 className="max-w-3xl text-4xl font-semibold text-foreground sm:text-5xl">
            Ekibinizin mesaisini takip etmek için gereken her şey
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Kullanmadığınız özellikleri kapatırsınız; ekranınız sade kalır.
          </p>
        </div>
      </section>
      <section className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-3">
        {groups.map((group) => (
          <div key={group.title} className="rounded-2xl border bg-card p-6 shadow-soft">
            <h2 className="text-2xl font-semibold text-foreground">{group.title}</h2>
            <p className="mt-1 text-muted-foreground">{group.lead}</p>
            <ul className="mt-5 space-y-3">
              {group.items.map((item) => (
                <li key={item} className="flex gap-2.5 text-foreground">
                  <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <TrialCta />
    </SiteShell>
  );
}
