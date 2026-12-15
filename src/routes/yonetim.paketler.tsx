import { Link, createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { PageHeader, Panel, Tone } from "@/components/panel-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TRIAL_DAYS, VAT_RATE, usePlatform, type Plan } from "@/lib/platform-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/yonetim/paketler")({
  head: () => pageHead("Paketler", "Paket fiyatlarını ve çalışan limitlerini düzenleyin."),
  component: PlansPage,
});

function PlansPage() {
  const { plans } = usePlatform();
  return (
    <>
      <PageHeader
        title="Paketler"
        description={`Kaydettiğiniz fiyat, fiyat sayfasında hemen görünür. Deneme ${TRIAL_DAYS} gün, KDV %${VAT_RATE} (fiyatlar KDV hariç).`}
        actions={
          <Button asChild variant="outline">
            <Link to="/fiyatlar">Fiyat sayfasını gör</Link>
          </Button>
        }
      />
      <div className="grid gap-4 md:grid-cols-2">
        {plans.map((plan) => (
          <PlanForm key={plan.key} plan={plan} />
        ))}
      </div>
    </>
  );
}

function PlanForm({ plan }: { plan: Plan }) {
  const { updatePlan } = usePlatform();
  const [monthly, setMonthly] = useState(String(plan.monthly));
  const [yearly, setYearly] = useState(String(plan.yearly));
  const [limit, setLimit] = useState(String(plan.employeeLimit));
  const [error, setError] = useState("");
  const dirty =
    monthly !== String(plan.monthly) ||
    yearly !== String(plan.yearly) ||
    limit !== String(plan.employeeLimit);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const values = [monthly, yearly, limit].map((v) => Number(v));
    if (values.some((v) => !Number.isInteger(v) || v <= 0)) {
      return setError("Tüm alanlara sıfırdan büyük tam sayı yazın.");
    }
    const [m = 0, y = 0, l = 0] = values;
    updatePlan(plan.key, { monthly: m, yearly: y, employeeLimit: l });
    setError("");
    toast.success(`${plan.name} paketi güncellendi`);
  };

  const fields = [
    { id: "monthly", label: "Aylık (₺)", value: monthly, set: setMonthly },
    { id: "yearly", label: "Yıllık (₺)", value: yearly, set: setYearly },
    { id: "limit", label: "Çalışan limiti", value: limit, set: setLimit },
  ];

  return (
    <Panel className="p-5">
      <form onSubmit={submit} noValidate>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-foreground">{plan.name}</h2>
          {plan.featured ? <Tone tone="info">Öne çıkan</Tone> : null}
        </div>
        <p className="text-sm text-muted-foreground">{plan.tagline}</p>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {fields.map((field) => (
            <div key={field.id} className="space-y-1.5">
              <Label htmlFor={`${plan.key}-${field.id}`}>{field.label}</Label>
              <Input
                id={`${plan.key}-${field.id}`}
                inputMode="numeric"
                value={field.value}
                onChange={(e) => field.set(e.target.value)}
              />
            </div>
          ))}
        </div>
        {error ? (
          <p role="alert" className="mt-3 text-sm font-medium text-destructive">
            {error}
          </p>
        ) : null}
        <Button type="submit" className="mt-4" disabled={!dirty}>
          Kaydet
        </Button>
      </form>
    </Panel>
  );
}
