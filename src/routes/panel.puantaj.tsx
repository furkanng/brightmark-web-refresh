import { Link, createFileRoute } from "@tanstack/react-router";
import { Pencil } from "lucide-react";
import { useState, type FormEvent } from "react";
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
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { COMPANY, type Employee, type Presence } from "@/lib/demo-data";
import { usePanel } from "@/lib/panel-store";
import { SHIFTS, formatDuration, lateMinutes, netMinutes } from "@/lib/puantaj";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/panel/puantaj")({
  validateSearch: z.object({ durum: z.string().optional() }),
  head: () => pageHead("Puantaj", "Bugünün giriş, çıkış, mola ve çalışma süreleri."),
  component: AttendancePage,
});

const FILTERS = [
  { value: "tumu", label: "Tümü" },
  { value: "iceride", label: "İçeride" },
  { value: "molada", label: "Molada" },
  { value: "gec", label: "Geç kaldı" },
  { value: "gelmedi", label: "Gelmedi" },
  { value: "izinli", label: "İzinli" },
  { value: "cikti", label: "Çıktı" },
];

function matches(employee: Employee, filter: string): boolean {
  if (filter === "tumu") return true;
  if (filter === "gec") return lateMinutes(employee.shift, employee.checkIn) > 0;
  return employee.presence === filter;
}

function AttendancePage() {
  const { employees } = usePanel();
  const { durum } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [editing, setEditing] = useState<Employee | null>(null);
  const active = FILTERS.some((f) => f.value === durum) && durum ? durum : "tumu";
  const rows = employees.filter((e) => e.active && matches(e, active));

  return (
    <>
      <PageHeader
        actions={
          <Button asChild variant="outline">
            <Link to="/panel/kayitlar">Giriş-çıkış kayıtları</Link>
          </Button>
        }
        title="Puantaj"
        description={`${COMPANY.today}. Eksik ya da hatalı bir kaydı "Düzelt" ile tamamlayabilirsiniz; ilk kayıt silinmez, düzeltme ayrıca saklanır.`}
      />
      <FilterChips
        label="Durum"
        options={FILTERS.map((f) => ({
          ...f,
          count: employees.filter((e) => e.active && matches(e, f.value)).length,
        }))}
        value={active}
        onChange={(value) =>
          void navigate({
            to: ".",
            search: (prev) => ({ ...prev, durum: value === "tumu" ? undefined : value }),
            replace: true,
          })
        }
      />

      <div className="mt-4">
        {rows.length === 0 ? (
          <EmptyState title="Kimse yok" text="Bu durumda bugün hiç çalışan bulunmuyor." />
        ) : (
          <Panel className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b text-xs text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-medium">Çalışan</th>
                  <th className="px-3 py-3 font-medium">Vardiya</th>
                  <th className="px-3 py-3 font-medium">Giriş</th>
                  <th className="px-3 py-3 font-medium">Çıkış</th>
                  <th className="px-3 py-3 font-medium">Mola</th>
                  <th className="px-3 py-3 font-medium">Net süre</th>
                  <th className="px-3 py-3 font-medium">Durum</th>
                  <th className="px-5 py-3">
                    <span className="sr-only">İşlem</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {rows.map((e) => {
                  const late = lateMinutes(e.shift, e.checkIn);
                  const net = netMinutes(e.checkIn, e.checkOut, e.breakMin, COMPANY.now);
                  return (
                    <tr key={e.id}>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <Initials name={e.name} />
                          <div className="min-w-0">
                            <p className="font-semibold text-foreground">{e.name}</p>
                            <p className="text-xs text-muted-foreground">{e.department}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-muted-foreground">{SHIFTS[e.shift].hours}</td>
                      <td className="px-3 py-3 tabular-nums">
                        {e.checkIn ?? <span className="text-muted-foreground">—</span>}
                        {late > 0 ? (
                          <Tone tone="warning" className="ml-2">
                            {late} dk geç
                          </Tone>
                        ) : null}
                      </td>
                      <td className="px-3 py-3 tabular-nums">
                        {e.checkOut ?? <span className="text-muted-foreground">—</span>}
                      </td>
                      <td className="px-3 py-3 tabular-nums text-muted-foreground">
                        {e.checkIn ? `${e.breakMin} dk` : "—"}
                      </td>
                      <td className="px-3 py-3 font-medium tabular-nums">
                        {net === null ? (
                          <span className="text-muted-foreground">—</span>
                        ) : (
                          formatDuration(net)
                        )}
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex flex-wrap gap-1.5">
                          <PresenceBadge presence={e.presence} />
                          {e.corrected ? <Tone tone="info">Düzeltildi</Tone> : null}
                        </div>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setEditing(e)}
                          aria-label={`${e.name} kaydını düzelt`}
                        >
                          <Pencil aria-hidden="true" />
                          Düzelt
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Panel>
        )}
      </div>

      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        {editing ? (
          <CorrectionForm key={editing.id} employee={editing} onDone={() => setEditing(null)} />
        ) : null}
      </Dialog>
    </>
  );
}

function CorrectionForm({ employee, onDone }: { employee: Employee; onDone: () => void }) {
  const { updateEmployee } = usePanel();
  const [checkIn, setCheckIn] = useState(employee.checkIn ?? "");
  const [checkOut, setCheckOut] = useState(employee.checkOut ?? "");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!checkIn) return setError("Giriş saatini yazın.");
    if (checkOut && checkOut <= checkIn) return setError("Çıkış saati girişten sonra olmalı.");
    if (reason.trim().length < 5) return setError("Kısa bir gerekçe yazın.");
    const presence: Presence = checkOut
      ? "cikti"
      : employee.presence === "molada"
        ? "molada"
        : "iceride";
    updateEmployee(employee.id, {
      checkIn,
      checkOut: checkOut || null,
      presence,
      breakMin: employee.checkIn ? employee.breakMin : 30,
      corrected: true,
    });
    toast.success(`${employee.name} kaydı düzeltildi`);
    onDone();
  };

  return (
    <DialogContent>
      <form onSubmit={submit} className="space-y-4">
        <DialogHeader>
          <DialogTitle>{employee.name} · kaydı düzelt</DialogTitle>
          <DialogDescription>
            Telefonla okutamadıysa ya da çıkışı unuttuysa saatleri buradan tamamlayın.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="checkin">Giriş saati</Label>
            <Input
              id="checkin"
              type="time"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="checkout">Çıkış saati</Label>
            <Input
              id="checkout"
              type="time"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="reason">Gerekçe</Label>
          <Textarea
            id="reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Örn. Telefonu bozuktu, girişini amiri bildirdi."
          />
        </div>
        {error ? (
          <p role="alert" className="text-sm font-medium text-destructive">
            {error}
          </p>
        ) : null}
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onDone}>
            Vazgeç
          </Button>
          <Button type="submit">Düzeltmeyi kaydet</Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}
