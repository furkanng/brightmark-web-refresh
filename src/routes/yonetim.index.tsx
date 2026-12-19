import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import {
  EmptyState,
  FilterChips,
  Initials,
  PageHeader,
  Panel,
  Tone,
  type ToneName,
} from "@/components/panel-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { COMPANIES, type CompanyStatus } from "@/lib/platform-data";
import { CompanyEditor } from "@/components/entity-editors";
import { usePlatform } from "@/lib/platform-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/yonetim/")({
  validateSearch: z.object({ q: z.string().optional(), durum: z.string().optional() }),
  head: () => pageHead("Firmalar", "Platformdaki tüm firmalar, paketleri ve abonelik durumları."),
  component: CompaniesPage,
});

const STATUS: Record<CompanyStatus, { label: string; tone: ToneName }> = {
  aktif: { label: "Aktif", tone: "success" },
  deneme: { label: "Denemede", tone: "info" },
  tolerans: { label: "Ödeme bekliyor", tone: "warning" },
  "salt-okunur": { label: "Kısıtlı", tone: "danger" },
};
const STATUS_KEYS = Object.keys(STATUS) as CompanyStatus[];

function CompaniesPage() {
  const { companies, setCompanies } = usePlatform();
  const [openId, setOpenId] = useState<string | null>(null);
  const { q = "", durum } = Route.useSearch();
  const navigate = Route.useNavigate();
  const goTo = useNavigate();

  const active = STATUS_KEYS.find((key) => key === durum) ?? "tumu";
  const needle = q.trim().toLocaleLowerCase("tr");
  const rows = companies.filter(
    (c) =>
      (active === "tumu" || c.status === active) &&
      (needle === "" || `${c.name} ${c.city} ${c.admin}`.toLocaleLowerCase("tr").includes(needle)),
  );
  const selected = companies.find((c) => c.id === openId) ?? null;
  const countOf = (status: CompanyStatus) => companies.filter((c) => c.status === status).length;

  const tiles = [
    { label: "Toplam firma", value: companies.length },
    { label: "Denemede", value: countOf("deneme") },
    { label: "Ödeme bekleyen", value: countOf("tolerans") },
    { label: "Toplam çalışan", value: companies.reduce((sum, c) => sum + c.employees, 0) },
  ];

  return (
    <>
      <PageHeader
        title="Firmalar"
        description="Bir firmaya tıklayın; deneme süresi ve destek işlemleri orada."
        actions={<CompanyEditor />}
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map((tile) => (
          <Panel key={tile.label} className="p-4">
            <p className="text-sm text-muted-foreground">{tile.label}</p>
            <p className="mt-1 font-display text-3xl font-semibold text-foreground tabular-nums">
              {tile.value}
            </p>
          </Panel>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative w-full lg:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Firma ara"
            placeholder="Firma, şehir ya da yönetici ara"
            className="h-10 bg-card pl-9"
            value={q}
            onChange={(e) =>
              void navigate({
                to: ".",
                search: (prev) => ({ ...prev, q: e.target.value || undefined }),
                replace: true,
              })
            }
          />
        </div>
        <FilterChips
          label="Durum"
          options={[
            { value: "tumu", label: "Tümü", count: companies.length },
            ...STATUS_KEYS.map((key) => ({
              value: key,
              label: STATUS[key].label,
              count: countOf(key),
            })),
          ]}
          value={active}
          onChange={(value) =>
            void navigate({
              to: ".",
              search: (prev) => ({ ...prev, durum: value === "tumu" ? undefined : value }),
              replace: true,
            })
          }
        />
      </div>

      <div className="mt-4">
        {rows.length === 0 ? (
          <EmptyState title="Firma bulunamadı" text="Aramayı ya da durum seçimini değiştirin." />
        ) : (
          <Panel className="divide-y">
            {rows.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setOpenId(c.id)}
                className="grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3 text-left transition-colors first:rounded-t-2xl last:rounded-b-2xl hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden focus-visible:ring-inset"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Initials name={c.name} className="rounded-xl" />
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-foreground">{c.name}</span>
                    <span className="block truncate text-sm text-muted-foreground">
                      {c.plan} · {c.employees} çalışan · {c.city}
                    </span>
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-4">
                  <span className="hidden text-sm text-muted-foreground md:inline">{c.note}</span>
                  <Tone tone={STATUS[c.status].tone}>{STATUS[c.status].label}</Tone>
                </span>
              </button>
            ))}
          </Panel>
        )}
      </div>

      <Sheet open={selected !== null} onOpenChange={(open) => !open && setOpenId(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-md">
          {selected ? (
            <>
              <SheetHeader>
                <SheetTitle className="text-left">{selected.name}</SheetTitle>
                <SheetDescription className="text-left">{selected.note}</SheetDescription>
              </SheetHeader>
              <dl className="mt-6 divide-y rounded-xl border text-sm">
                {[
                  ["Durum", STATUS[selected.status].label],
                  ["Paket", selected.plan],
                  ["Çalışan", String(selected.employees)],
                  ["Yönetici", selected.admin],
                  ["Telefon", selected.phone],
                  ["Kayıt", selected.joined],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 px-4 py-3">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-right font-medium text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 space-y-2">
                <CompanyEditor company={selected} />
                {selected.status !== "aktif" ? (
                  <Button
                    className="w-full justify-start"
                    variant="outline"
                    onClick={() => {
                      setCompanies((list) =>
                        list.map((c) =>
                          c.id === selected.id
                            ? { ...c, status: "deneme", note: "Deneme 7 gün uzatıldı" }
                            : c,
                        ),
                      );
                      toast.success(`${selected.name}: deneme 7 gün uzatıldı`);
                    }}
                  >
                    Denemeyi 7 gün uzat
                  </Button>
                ) : null}
                <Button
                  className="w-full justify-start"
                  variant="outline"
                  onClick={() => {
                    toast("Örnek firma paneli açılıyor", {
                      description: "Gerçek firma geçişi ve işlem kaydı henüz bağlı değil.",
                    });
                    void goTo({ to: "/panel" });
                  }}
                >
                  Destek için firmanın panelini aç
                </Button>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </>
  );
}
