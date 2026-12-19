import { useState } from "react";
import { toast } from "sonner";
import { Panel, PanelTitle, Tone } from "./panel-ui";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useDemo } from "@/lib/workspace-store";
import { getSection, transitionRecord, SECTIONS } from "@/lib/workspace-data";
import { recordTitle } from "./workspace-page";
export function DemoApprovalInbox() {
  const { records, save } = useDemo();
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const pending = records.filter(
    (r) =>
      !r.archived &&
      r.state === "Bekliyor" &&
      !r.section.startsWith("admin-") &&
      SECTIONS.find((s) => s.key === r.section)?.tabs.find((t) => t.key === r.tab)?.decision,
  );
  if (!pending.length) return null;
  return (
    <Panel className="mt-6">
      <PanelTitle>Diğer bölüm talepleri</PanelTitle>
      <div className="divide-y">
        {pending.map((r) => (
          <article key={r.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold">{recordTitle(r)}</h3>
              <Tone tone="info">{getSection(r.section).title}</Tone>
              <p className="mt-1 text-sm text-muted-foreground">
                {Object.values(r.values).slice(1, 4).join(" · ")}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Input
                aria-label={`${r.id} ret gerekçesi`}
                placeholder="Ret gerekçesi"
                className="w-40"
                value={reasons[r.id] ?? ""}
                onChange={(e) => setReasons({ ...reasons, [r.id]: e.target.value })}
              />
              <Button
                onClick={() => {
                  save(transitionRecord(r, "Onaylandı", "Toplu onay ekranı"));
                  toast.success("Örnek talep onaylandı", {
                    action: { label: "Geri al", onClick: () => save(r) },
                  });
                }}
              >
                Onayla
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  if ((reasons[r.id]?.trim().length ?? 0) < 3) {
                    toast.error("Kısa bir ret gerekçesi yazın");
                    return;
                  }
                  save(transitionRecord(r, "Reddedildi", reasons[r.id] ?? ""));
                }}
              >
                Reddet
              </Button>
            </div>
          </article>
        ))}
      </div>
    </Panel>
  );
}
