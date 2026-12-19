import { Link, createFileRoute } from "@tanstack/react-router";
import { Copy, Search, UserPlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import {
  EmptyState,
  FilterChips,
  Initials,
  PageHeader,
  Panel,
  PresenceBadge,
  Tone,
} from "@/components/panel-ui";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { COMPANY, DEPARTMENTS } from "@/lib/demo-data";
import { usePanel } from "@/lib/panel-store";
import { EmployeeEditor } from "@/components/entity-editors";
import { SHIFTS } from "@/lib/puantaj";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/panel/calisanlar")({
  validateSearch: z.object({ q: z.string().optional(), departman: z.string().optional() }),
  head: () => pageHead("Çalışanlar", "Ekibinizdeki herkes, bugünkü durumları ve hesap işlemleri."),
  component: EmployeesPage,
});

async function copy(text: string, message: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(message);
  } catch {
    toast.error("Kopyalanamadı, elle seçip kopyalayın.");
  }
}

function EmployeesPage() {
  const { employees, updateEmployee } = usePanel();
  const { q = "", departman } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [openId, setOpenId] = useState<string | null>(null);

  const dept = DEPARTMENTS.some((d) => d === departman) && departman ? departman : "tumu";
  const needle = q.trim().toLocaleLowerCase("tr");
  const rows = employees.filter(
    (e) =>
      (dept === "tumu" || e.department === dept) &&
      (needle === "" ||
        e.name.toLocaleLowerCase("tr").includes(needle) ||
        e.phone.replaceAll(" ", "").includes(needle.replaceAll(" ", ""))),
  );
  const selected = employees.find((e) => e.id === openId) ?? null;
  const inviteLink = `Örnek davet · Firma kodu: ${COMPANY.code}`;

  return (
    <>
      <PageHeader
        title="Çalışanlar"
        description={`${employees.length} kişi · planınız ${COMPANY.employeeLimit} kişiye kadar izin veriyor.`}
        actions={
          <>
            <EmployeeEditor />
            <Dialog>
              <DialogTrigger asChild>
                <Button>
                  <UserPlus aria-hidden="true" />
                  Çalışan davet et
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Çalışan davet et</DialogTitle>
                  <DialogDescription>
                    Bu ekran örnek daveti gösterir. Gerçek SMS veya WhatsApp mesajı gönderilmez;
                    gerçek davet bağlantısı Laravel aktarımında oluşturulacak.
                  </DialogDescription>
                </DialogHeader>
                <Button asChild variant="outline">
                  <Link to="/davet">Davet ekranı örneğini aç</Link>
                </Button>
                <div className="space-y-3">
                  {[
                    { label: "Davet bağlantısı", value: inviteLink },
                    { label: "Firma kodu", value: COMPANY.code },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center gap-3 rounded-xl border bg-muted/50 p-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-muted-foreground">{row.label}</p>
                        <p className="truncate font-semibold text-foreground">{row.value}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => void copy(row.value, `${row.label} kopyalandı`)}
                      >
                        <Copy aria-hidden="true" />
                        Kopyala
                      </Button>
                    </div>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
          </>
        }
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative w-full lg:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Çalışan ara"
            placeholder="Ad ya da telefon ara"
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
          label="Departman"
          options={[
            { value: "tumu", label: "Tüm departmanlar" },
            ...DEPARTMENTS.map((d) => ({ value: d, label: d })),
          ]}
          value={dept}
          onChange={(value) =>
            void navigate({
              to: ".",
              search: (prev) => ({ ...prev, departman: value === "tumu" ? undefined : value }),
              replace: true,
            })
          }
        />
      </div>

      <div className="mt-4">
        {rows.length === 0 ? (
          <EmptyState
            title="Sonuç bulunamadı"
            text="Aramayı ya da departman seçimini değiştirin."
          />
        ) : (
          <Panel className="divide-y">
            {rows.map((e) => (
              <button
                key={e.id}
                type="button"
                onClick={() => setOpenId(e.id)}
                className="grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3 text-left transition-colors first:rounded-t-2xl last:rounded-b-2xl hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden focus-visible:ring-inset"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Initials name={e.name} />
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-foreground">{e.name}</span>
                    <span className="block truncate text-sm text-muted-foreground">
                      {e.title} · {e.department}
                    </span>
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-4">
                  <span className="hidden text-sm text-muted-foreground tabular-nums md:inline">
                    {e.phone}
                  </span>
                  {e.active ? (
                    <PresenceBadge presence={e.presence} />
                  ) : (
                    <Tone tone="neutral">Pasif</Tone>
                  )}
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
                <div className="flex items-center gap-3">
                  <Initials name={selected.name} className="size-12 text-sm" />
                  <div className="min-w-0 text-left">
                    <SheetTitle>{selected.name}</SheetTitle>
                    <SheetDescription>
                      {selected.title} · {selected.department}
                    </SheetDescription>
                  </div>
                </div>
              </SheetHeader>
              <dl className="mt-6 divide-y rounded-xl border text-sm">
                {[
                  ["Bugün", selected.active ? null : "Pasif"],
                  ["Telefon", selected.phone],
                  [
                    "Vardiya",
                    `${SHIFTS[selected.shift].label} · ${SHIFTS[selected.shift].hours ?? ""}`,
                  ],
                  ["İşe başlama", selected.startDate],
                  ["Haftalık çalışma", `${selected.weeklyHours} saat`],
                  [
                    "Telefon kilidi",
                    selected.deviceBound ? "Bu telefona bağlı" : "Bağlı telefon yok",
                  ],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4 px-4 py-3">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-right font-medium text-foreground">
                      {value ?? <PresenceBadge presence={selected.presence} />}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 space-y-2">
                <EmployeeEditor employee={selected} />
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => {
                    const code = String(Math.floor(100000 + Math.random() * 900000));
                    toast.success(`Geçici şifre: ${code}`, {
                      description: `${selected.name} ilk girişte yeni şifresini belirler.`,
                    });
                  }}
                >
                  Geçici şifre ver
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  disabled={!selected.deviceBound}
                  onClick={() => {
                    updateEmployee(selected.id, { deviceBound: false });
                    toast.success("Telefon kilidi sıfırlandı", {
                      description: "Yeni telefonuyla giriş yaptığında tekrar bağlanır.",
                    });
                  }}
                >
                  Telefonu değişti, kilidi sıfırla
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => {
                    updateEmployee(selected.id, { active: !selected.active });
                    toast.success(
                      selected.active
                        ? `${selected.name} pasife alındı`
                        : `${selected.name} yeniden etkin`,
                    );
                  }}
                >
                  {selected.active
                    ? "Pasife al (giriş yapamaz, kayıtları kalır)"
                    : "Yeniden etkinleştir"}
                </Button>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </>
  );
}
