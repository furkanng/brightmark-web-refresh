import { useState, type FormEvent } from "react";
import { Archive, ArrowLeft, ArrowRight, Download, Plus, Search, Send } from "lucide-react";
import { toast } from "sonner";
import {
  EmptyState,
  FilterChips,
  Initials,
  PageHeader,
  Panel,
  Tone,
  type ToneName,
} from "./panel-ui";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";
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
} from "./ui/alert-dialog";
import {
  csvCell,
  getSection,
  transitionRecord,
  validateValues,
  type TabSpec,
  type WorkspaceRecord,
  type RecordState,
} from "@/lib/workspace-data";
import { useDemo } from "@/lib/workspace-store";
import { downloadText } from "@/lib/downloads";
export interface WorkspaceSearch {
  sekme?: string | undefined;
  q?: string | undefined;
  durum?: string | undefined;
  sayfa?: number | undefined;
}
const tones: Record<RecordState, ToneName> = {
  Bekliyor: "warning",
  Onaylandı: "success",
  Reddedildi: "danger",
  Tamamlandı: "success",
  Aktif: "info",
  Taslak: "neutral",
  Okundu: "neutral",
};
export function recordTitle(record: WorkspaceRecord): string {
  return Object.values(record.values)[0] ?? "Kayıt";
}
export function WorkspacePage({
  sectionKey,
  search,
  onSearch,
}: {
  sectionKey: string;
  search: WorkspaceSearch;
  onSearch: (next: WorkspaceSearch) => void;
}) {
  const section = getSection(sectionKey);
  const tab = section.tabs.find((t) => t.key === search.sekme) ?? section.tabs[0]!;
  const { records, save, events } = useDemo();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editing, setEditing] = useState<WorkspaceRecord | "new" | null>(null);
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [reply, setReply] = useState("");
  const all = records.filter((r) => r.section === sectionKey && r.tab === tab.key);
  const selected =
    records.find((r) => r.id === selectedId && r.section === sectionKey && r.tab === tab.key) ??
    null;
  const status = search.durum ?? "tumu";
  const needle = (search.q ?? "").trim().toLocaleLowerCase("tr-TR");
  const filtered = all.filter(
    (r) =>
      (status === "arsiv"
        ? r.archived
        : !r.archived && (status === "tumu" || r.state === status)) &&
      Object.values(r.values).join(" ").toLocaleLowerCase("tr-TR").includes(needle),
  );
  const pages = Math.max(1, Math.ceil(filtered.length / 6));
  const page = Math.min(pages, Math.max(1, Math.floor(search.sayfa ?? 1)));
  const visible = filtered.slice((page - 1) * 6, page * 6);
  const states = [...new Set(all.filter((r) => !r.archived).map((r) => r.state))];
  const changeTab = (key: string) => {
    setSelectedId(null);
    setEditing(null);
    onSearch({ sekme: key });
  };
  function changeState(record: WorkspaceRecord, next: RecordState) {
    if (next === "Reddedildi" && reason.trim().length < 3) {
      setError("Reddetmek için kısa bir gerekçe yazın.");
      return;
    }
    const updated = transitionRecord(record, next, reason.trim());
    save(updated);
    setError("");
    setReason("");
    toast.success(`${recordTitle(record)}: ${next.toLocaleLowerCase("tr-TR")}`, {
      action: { label: "Geri al", onClick: () => save(record) },
    });
  }
  function exportCsv() {
    const fields = tab.fields;
    const text = [
      fields.map((f) => csvCell(f.label)).join(";"),
      ...filtered.map((r) => fields.map((f) => csvCell(r.values[f.key] ?? "")).join(";")),
    ].join("\r\n");
    downloadText(`\uFEFF${text}`, `nova-${sectionKey}-${tab.key}.csv`, "text/csv;charset=utf-8");
  }
  return (
    <>
      <PageHeader
        title={section.title}
        description={section.description}
        actions={
          <>
            <Button variant="outline" onClick={exportCsv}>
              <Download aria-hidden="true" /> CSV indir
            </Button>
            {tab.create && !tab.readonly ? (
              <Button onClick={() => setEditing("new")}>
                <Plus aria-hidden="true" />
                {tab.create}
              </Button>
            ) : null}
          </>
        }
      />
      <div
        role="tablist"
        aria-label={`${section.title} bölümleri`}
        className="mb-6 flex flex-wrap gap-1 border-b pb-2"
      >
        {section.tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab.key === t.key}
            onClick={() => changeTab(t.key)}
            className="min-h-10 cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent aria-selected:bg-accent aria-selected:text-primary"
          >
            {t.title}
          </button>
        ))}
      </div>
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Toplam kayıt", value: all.filter((r) => !r.archived).length },
          {
            label: "Bekleyen / taslak",
            value: all.filter((r) => !r.archived && ["Bekliyor", "Taslak"].includes(r.state))
              .length,
          },
          {
            label: "Tamamlanan",
            value: all.filter(
              (r) => !r.archived && ["Onaylandı", "Tamamlandı", "Okundu"].includes(r.state),
            ).length,
          },
          { label: "Arşivlenen", value: all.filter((r) => r.archived).length },
        ].map((item) => (
          <Panel key={item.label} className="p-4">
            <p className="text-xs text-muted-foreground">{item.label}</p>
            <p className="mt-1 font-display text-3xl font-semibold tabular-nums">{item.value}</p>
          </Panel>
        ))}
      </div>
      <div className="mb-4 flex flex-col gap-3">
        <div className="relative max-w-md">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 size-4 text-muted-foreground"
          />
          <Input
            type="search"
            aria-label={`${section.title} ara`}
            placeholder="Kayıtlarda ara…"
            value={search.q ?? ""}
            className="h-10 bg-card pl-9"
            onChange={(e) => onSearch({ ...search, q: e.target.value || undefined, sayfa: 1 })}
          />
        </div>
        <FilterChips
          label="Kayıt durumu"
          options={[
            { value: "tumu", label: "Tümü" },
            ...states.map((state) => ({ value: state, label: state })),
            { value: "arsiv", label: "Arşiv" },
          ]}
          value={status}
          onChange={(durum) => onSearch({ ...search, durum, sayfa: 1 })}
        />
      </div>
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0">
          <Panel className="overflow-hidden">
            <div className="border-b px-5 py-4">
              <h2 className="font-semibold">{tab.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{tab.description}</p>
            </div>
            {visible.length ? (
              <ul className="divide-y">
                {visible.map((r) => (
                  <li key={r.id}>
                    <button
                      onClick={() => {
                        setSelectedId(r.id);
                        setReason("");
                        setError("");
                        setReply("");
                      }}
                      className="grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 text-left hover:bg-accent/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden focus-visible:ring-inset"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Initials name={recordTitle(r)} className="hidden sm:inline-flex" />
                        <span className="min-w-0">
                          <span className="block break-words font-semibold">{recordTitle(r)}</span>
                          <span className="mt-1 block text-sm text-muted-foreground">
                            {tab.fields
                              .slice(1, 4)
                              .map((f) => r.values[f.key])
                              .filter(Boolean)
                              .join(" · ")}
                          </span>
                        </span>
                      </span>
                      <Tone tone={r.archived ? "neutral" : tones[r.state]}>
                        {r.archived ? "Arşiv" : r.state}
                      </Tone>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                title="Kayıt bulunamadı"
                text="Aramayı ve durum seçimini değiştirin ya da yeni kayıt ekleyin."
              />
            )}
          </Panel>
          <div className="mt-3 flex items-center justify-between gap-2 text-sm text-muted-foreground">
            <span>
              {filtered.length} kayıt · {page} / {pages}
            </span>
            <div className="flex gap-2">
              <Button
                aria-label="Önceki sayfa"
                variant="outline"
                size="icon"
                disabled={page <= 1}
                onClick={() => onSearch({ ...search, sayfa: page - 1 })}
              >
                <ArrowLeft />
              </Button>
              <Button
                aria-label="Sonraki sayfa"
                variant="outline"
                size="icon"
                disabled={page >= pages}
                onClick={() => onSearch({ ...search, sayfa: page + 1 })}
              >
                <ArrowRight />
              </Button>
            </div>
          </div>
        </div>
        <Panel className="p-5">
          <h2 className="font-semibold">Nasıl kullanılır?</h2>
          <ol className="mt-3 space-y-3 text-sm text-muted-foreground">
            <li>1. Bir kayda tıklayıp ayrıntılarını açın.</li>
            <li>
              2.{" "}
              {tab.readonly
                ? "Bilgileri inceleyin veya CSV olarak indirin."
                : "Bilgileri düzenleyin ve işleminizi seçin."}
            </li>
            <li>3. Durum ve işlem geçmişi anında güncellenir.</li>
          </ol>
          <p className="mt-5 rounded-lg bg-accent p-3 text-xs leading-relaxed text-accent-foreground">
            Örnek çalışma alanı. Gerçek kayıt, ödeme, mesaj veya erişim işlemi yapılmaz. Yenilemede
            değişiklikler sıfırlanır.
          </p>
        </Panel>
      </div>
      {sectionKey.includes("kayitlar") && events.length > 0 ? (
        <Panel className="mt-6 p-5">
          <h2 className="font-semibold">Bu oturumdaki işlemler</h2>
          <ul className="mt-3 divide-y text-sm">
            {events.map((event, i) => (
              <li key={i} className="py-2">
                {event}
              </li>
            ))}
          </ul>
        </Panel>
      ) : null}
      <Sheet open={selected !== null} onOpenChange={(open) => !open && setSelectedId(null)}>
        <SheetContent className="w-full overflow-y-auto p-6 sm:max-w-lg">
          {selected ? (
            <>
              <SheetHeader className="p-0 pr-6">
                <SheetTitle>{recordTitle(selected)}</SheetTitle>
                <SheetDescription>{tab.title} · Örnek kayıt</SheetDescription>
              </SheetHeader>
              <div className="mt-5">
                <Tone tone={tones[selected.state]}>{selected.state}</Tone>
              </div>
              <dl className="mt-5 divide-y rounded-xl border px-4 text-sm">
                {tab.fields.map((field) => (
                  <div key={field.key} className="py-3">
                    <dt className="text-xs text-muted-foreground">{field.label}</dt>
                    <dd className="mt-1 whitespace-pre-wrap break-words font-medium">
                      {selected.values[field.key]}
                    </dd>
                  </div>
                ))}
              </dl>
              {selected.attachment ? (
                <Button
                  className="mt-4 w-full"
                  variant="outline"
                  onClick={() =>
                    downloadText(
                      `Nova PDKS · Örnek belge\n${recordTitle(selected)}\n${Object.entries(
                        selected.values,
                      )
                        .map(([key, value]) => `${key}: ${value}`)
                        .join("\n")}\nGerçek dosya değildir.`,
                      "nova-ornek-belge.txt",
                    )
                  }
                >
                  <Download /> Örnek belgeyi indir
                </Button>
              ) : null}
              {!tab.readonly && !selected.archived ? (
                <div className="mt-5 space-y-3">
                  <Button variant="outline" className="w-full" onClick={() => setEditing(selected)}>
                    Bilgileri düzenle
                  </Button>
                  {(tab.decision && ["Bekliyor", "Taslak"].includes(selected.state)) ||
                  (tab.complete &&
                    !["Tamamlandı", "Okundu", "Reddedildi"].includes(selected.state)) ? (
                    <>
                      <Label htmlFor="decision-reason">
                        İşlem açıklaması{tab.decision ? " (ret için gerekli)" : ""}
                      </Label>
                      <Textarea
                        id="decision-reason"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Kısa bir açıklama yazın"
                      />
                      {error ? (
                        <p role="alert" className="text-sm text-destructive">
                          {error}
                        </p>
                      ) : null}
                      <div className="flex flex-wrap gap-2">
                        {tab.decision && ["Bekliyor", "Taslak"].includes(selected.state) ? (
                          <>
                            <Button onClick={() => changeState(selected, "Onaylandı")}>
                              Onayla
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => changeState(selected, "Reddedildi")}
                            >
                              Reddet
                            </Button>
                          </>
                        ) : null}
                        {tab.complete &&
                        !["Tamamlandı", "Okundu", "Reddedildi"].includes(selected.state) ? (
                          <Button
                            variant="secondary"
                            disabled={sectionKey === "bordro" && selected.state !== "Onaylandı"}
                            onClick={() =>
                              changeState(
                                selected,
                                sectionKey === "bildirimler" ? "Okundu" : "Tamamlandı",
                              )
                            }
                          >
                            {tab.complete}
                          </Button>
                        ) : null}
                      </div>
                    </>
                  ) : null}
                </div>
              ) : null}
              {sectionKey.includes("destek") ||
              (sectionKey === "kvkk" && tab.key === "talepler") ? (
                <div className="mt-6">
                  <h3 className="font-semibold">Yanıtlar</h3>
                  <ul className="mt-3 space-y-2">
                    {selected.replies.map((text, i) => (
                      <li
                        key={i}
                        className="rounded-xl bg-accent p-3 text-sm whitespace-pre-wrap break-words"
                      >
                        {text}
                      </li>
                    ))}
                  </ul>
                  <form
                    className="mt-3 space-y-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!reply.trim()) return;
                      save({
                        ...selected,
                        replies: [...selected.replies, reply.trim()],
                        history: [...selected.history, "Örnek yanıt eklendi"],
                      });
                      setReply("");
                    }}
                  >
                    <Label htmlFor="record-reply">Örnek yanıt</Label>
                    <Textarea
                      id="record-reply"
                      value={reply}
                      onChange={(e) => setReply(e.target.value)}
                      required
                    />
                    <Button type="submit">
                      <Send />
                      Yanıt ekle
                    </Button>
                  </form>
                </div>
              ) : null}
              <div className="mt-6">
                <h3 className="font-semibold">İşlem geçmişi</h3>
                <ol className="mt-3 space-y-3 border-l pl-4 text-sm text-muted-foreground">
                  {selected.history.map((event, i) => (
                    <li key={i}>{event}</li>
                  ))}
                </ol>
              </div>
              {!tab.readonly ? (
                <div className="mt-6">
                  {selected.archived ? (
                    <Button
                      variant="outline"
                      onClick={() => {
                        save({
                          ...selected,
                          archived: false,
                          history: [...selected.history, "Arşivden çıkarıldı"],
                        });
                        toast.success("Arşivden çıkarıldı");
                      }}
                    >
                      Arşivden çıkar
                    </Button>
                  ) : (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline">
                          <Archive />
                          Arşive al
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Kayıt arşive alınsın mı?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Kayıt silinmez. Arşiv filtresinden geri getirebilirsiniz.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Vazgeç</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => {
                              save({
                                ...selected,
                                archived: true,
                                history: [...selected.history, "Arşive alındı"],
                              });
                              setSelectedId(null);
                              toast.success("Kayıt arşive alındı", {
                                action: { label: "Geri al", onClick: () => save(selected) },
                              });
                            }}
                          >
                            Arşive al
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </div>
              ) : null}
            </>
          ) : null}
        </SheetContent>
      </Sheet>
      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          {editing ? (
            <RecordForm
              key={editing === "new" ? `${sectionKey}-${tab.key}` : editing.id}
              spec={tab}
              record={editing === "new" ? undefined : editing}
              onCancel={() => setEditing(null)}
              onSave={(values, attachment) => {
                const previous = editing === "new" ? null : editing;
                save({
                  id: previous?.id ?? `demo-${crypto.randomUUID()}`,
                  section: sectionKey,
                  tab: tab.key,
                  values,
                  state: previous?.state ?? tab.initial ?? "Bekliyor",
                  archived: previous?.archived ?? false,
                  history: [
                    ...(previous?.history ?? []),
                    previous ? "Bilgiler düzenlendi" : "Örnek kayıt eklendi",
                  ],
                  replies: previous?.replies ?? [],
                  attachment,
                });
                setEditing(null);
                onSearch({ sekme: tab.key });
                toast.success(previous ? "Bilgiler güncellendi" : "Örnek kayıt eklendi");
              }}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
export function RecordForm({
  spec,
  record,
  onSave,
  onCancel,
}: {
  spec: TabSpec;
  record: WorkspaceRecord | undefined;
  onSave: (values: Record<string, string>, attachment: string) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = useState<Record<string, string>>(
    record?.values ?? Object.fromEntries(spec.fields.map((f) => [f.key, ""])),
  );
  const [attachment, setAttachment] = useState(record?.attachment ?? "");
  const [error, setError] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    const problem = validateValues(spec, values);
    if (problem) {
      setError(problem);
      return;
    }
    onSave(Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()])), attachment);
  }
  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <DialogHeader>
        <DialogTitle>{record ? "Bilgileri düzenle" : spec.create}</DialogTitle>
        <DialogDescription>
          Yalnızca örnek veriler değişir. Gerçek kişisel veya gizli bilgi girmeyin.
        </DialogDescription>
      </DialogHeader>
      {spec.fields.map((field) => (
        <div key={field.key} className="space-y-1.5">
          <Label htmlFor={`field-${field.key}`}>{field.label}</Label>
          {field.type === "textarea" ? (
            <Textarea
              id={`field-${field.key}`}
              value={values[field.key] ?? ""}
              onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
            />
          ) : field.type === "select" ? (
            <Select
              value={values[field.key] ?? ""}
              onValueChange={(value) => setValues({ ...values, [field.key]: value })}
            >
              <SelectTrigger id={`field-${field.key}`} className="w-full">
                <SelectValue placeholder="Seçin" />
              </SelectTrigger>
              <SelectContent>
                {field.options?.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            <Input
              id={`field-${field.key}`}
              type={field.type ?? "text"}
              step="any"
              value={values[field.key] ?? ""}
              onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
            />
          )}
        </div>
      ))}
      {spec.attachment ? (
        <div className="space-y-1.5">
          <Label htmlFor="record-file">Örnek dosya adı (isteğe bağlı)</Label>
          <Input
            id="record-file"
            type="file"
            onChange={(e) => setAttachment(e.target.files?.[0]?.name ?? "")}
          />
          <p className="text-xs text-muted-foreground">
            Yalnızca dosya adı gösterilir. İçeriği okunmaz, saklanmaz ve yüklenmez.
          </p>
          {attachment ? <p className="text-sm">{attachment}</p> : null}
        </div>
      ) : null}
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Vazgeç
        </Button>
        <Button type="submit">Kaydet</Button>
      </DialogFooter>
    </form>
  );
}
