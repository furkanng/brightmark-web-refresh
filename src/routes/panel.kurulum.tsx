import { Link, createFileRoute } from "@tanstack/react-router";
import { Check, Building2, QrCode, Users } from "lucide-react";
import { PageHeader, Panel } from "@/components/panel-ui";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/lib/workspace-store";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/panel/kurulum")({
  head: () => pageHead("İlk kurulum", "Üç adımda örnek çalışma alanınızı hazırlayın."),
  component: Page,
});
function Page() {
  const { records, save } = useDemo();
  const steps = [
    {
      key: "company",
      title: "Firmanızı tanıyın",
      text: "Firma bilgileri ve çalışma kurallarını inceleyin.",
      to: "/panel/ayarlar",
      icon: Building2,
    },
    {
      key: "qr",
      title: "İlk QR noktanızı açın",
      text: "Yeni bir nokta oluşturun veya örnek kodu yazdırın.",
      to: "/panel/qr-noktalari",
      icon: QrCode,
    },
    {
      key: "team",
      title: "Ekibinizi ekleyin",
      text: "Çalışan ekleyin ve örnek davet ekranını inceleyin.",
      to: "/panel/calisanlar",
      icon: Users,
    },
  ] as const;
  return (
    <>
      <PageHeader
        title="İlk kurulum"
        description="Üç kısa adım. İstediğiniz zaman dönüp tamamlayabilirsiniz."
      />
      <div className="space-y-4">
        {steps.map((step, i) => {
          const done = records.some((r) => r.id === `setup-${step.key}`);
          return (
            <Panel key={step.key} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                {done ? <Check /> : <step.icon />}
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-semibold">
                  {i + 1}. {step.title}
                </h2>
                <p className="text-sm text-muted-foreground">{step.text}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild variant="outline">
                  <Link to={step.to}>Adımı aç</Link>
                </Button>
                <Button
                  disabled={done}
                  onClick={() =>
                    save({
                      id: `setup-${step.key}`,
                      section: "kurulum",
                      tab: "adimlar",
                      values: { name: step.title },
                      state: "Tamamlandı",
                      archived: false,
                      history: ["Kurulum adımı tamamlandı"],
                      replies: [],
                      attachment: "",
                    })
                  }
                >
                  {done ? "Tamamlandı" : "Tamamlandı işaretle"}
                </Button>
              </div>
            </Panel>
          );
        })}
      </div>
      <Button asChild className="mt-6">
        <Link to="/panel">Örnek panele dön</Link>
      </Button>
    </>
  );
}
