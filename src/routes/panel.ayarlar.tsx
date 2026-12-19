import { Link, createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";

import { PageHeader, Panel, PanelTitle, Tone } from "@/components/panel-ui";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { COMPANY } from "@/lib/demo-data";
import { usePanel } from "@/lib/panel-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/panel/ayarlar")({
  head: () => pageHead("Ayarlar", "Firma bilgileri, çalışma kuralları ve aboneliğiniz."),
  component: SettingsPage,
});

function SettingsPage() {
  const { rules, toggleRule, employees } = usePanel();
  const used = Math.round((employees.length / COMPANY.employeeLimit) * 100);

  return (
    <>
      <PageHeader title="Ayarlar" description="Değişiklikler anında geçerli olur." />
      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {(
          [
            { title: "İlk kurulum", to: "/panel/kurulum", text: "Üç adımlık başlangıç" },
            {
              title: "Ekip düzeni",
              to: "/panel/ekip-yonetimi",
              text: "Departman, yetki ve kullanıcılar",
            },
            {
              title: "Ekranlar ve cihazlar",
              to: "/panel/ekranlar",
              text: "Eşleştirme ve bağlantı durumu",
            },
            { title: "Abonelik", to: "/panel/abonelik", text: "Paket, ödeme ve faturalar" },
            { title: "Veri ve gizlilik", to: "/panel/kvkk", text: "Başvurular ve örnek metinler" },
            { title: "Entegrasyonlar", to: "/panel/entegrasyonlar", text: "ERP bağlantı tasarımı" },
            {
              title: "İşlem kayıtları",
              to: "/panel/islem-kayitlari",
              text: "Bu oturumdaki işlem geçmişi",
            },
            { title: "Hesabım", to: "/hesap", text: "Profil ve örnek güvenlik" },
            { title: "Ekran eşleştir", to: "/kiosk-eslestir", text: "Ekranın eşleştirme görünümü" },
          ] as const
        ).map((item) => (
          <Link
            to={item.to}
            key={item.title}
            className="rounded-xl border bg-card p-4 transition-colors hover:border-primary/40"
          >
            <span className="block font-semibold">{item.title} →</span>
            <span className="mt-1 block text-sm text-muted-foreground">{item.text}</span>
          </Link>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Panel>
          <PanelTitle>Kurallar</PanelTitle>
          <ul className="divide-y">
            {rules.map((rule) => (
              <li key={rule.key} className="flex items-center justify-between gap-4 px-5 py-4">
                <div className="min-w-0">
                  <p className="font-semibold text-foreground">{rule.name}</p>
                  <p className="text-sm text-muted-foreground">{rule.description}</p>
                </div>
                <Switch
                  checked={rule.on}
                  aria-label={rule.name}
                  onCheckedChange={(checked) => {
                    toggleRule(rule.key);
                    toast(`${rule.name}: ${checked ? "açık" : "kapalı"}`);
                  }}
                />
              </li>
            ))}
          </ul>
        </Panel>

        <div className="space-y-6">
          <Panel>
            <PanelTitle
              aside={<Tone tone="warning">Deneme · {COMPANY.trialDaysLeft} gün kaldı</Tone>}
            >
              Abonelik
            </PanelTitle>
            <div className="space-y-4 px-5 pb-5">
              <div>
                <p className="font-display text-2xl font-semibold text-foreground">
                  {COMPANY.plan} · {COMPANY.planPrice}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Deneme bitse de çalışanların okutmaları kaydedilmeye devam eder.
                </p>
              </div>
              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Çalışan</span>
                  <span className="font-medium text-foreground">
                    {employees.length} / {COMPANY.employeeLimit}
                  </span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${used}%` }} />
                </div>
              </div>
              <Button asChild className="w-full">
                <Link to="/fiyatlar">Paketleri gör</Link>
              </Button>
            </div>
          </Panel>

          <Panel>
            <PanelTitle>Firma</PanelTitle>
            <dl className="divide-y px-5 pb-2 text-sm">
              {[
                ["Firma adı", COMPANY.name],
                ["Firma kodu", COMPANY.code],
                ["Yönetici", COMPANY.adminName],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-3">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="font-medium text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        </div>
      </div>
    </>
  );
}
