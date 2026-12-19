import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";

import { PageHeader, Panel, Tone } from "@/components/panel-ui";
import { Switch } from "@/components/ui/switch";
import { usePanel } from "@/lib/panel-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/panel/eklentiler")({
  head: () =>
    pageHead("Eklentiler", "İhtiyacınız olan özellikleri açın, kullanmadıklarınızı kapatın."),
  component: ModulesPage,
});

function ModulesPage() {
  const { modules, toggleModule } = usePanel();

  return (
    <>
      <PageHeader
        title="Eklentiler"
        description="Örnek eklenti durumlarını değiştirin. Tüm tasarım ekranları inceleyebilmeniz için açık kalır."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {modules.map((module) => (
          <Panel key={module.key} className="flex flex-col p-5">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-semibold text-foreground">{module.name}</h2>
              {module.state === "soon" ? (
                <Tone tone="neutral">Yakında</Tone>
              ) : (
                <Switch
                  checked={module.state === "on"}
                  aria-label={`${module.name} eklentisi`}
                  onCheckedChange={(checked) => {
                    toggleModule(module.key);
                    toast(`${module.name} ${checked ? "açıldı" : "kapatıldı"}`);
                  }}
                />
              )}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{module.description}</p>
            {module.state !== "soon" ? (
              <p className="mt-auto pt-4 text-sm font-semibold text-foreground">{module.price}</p>
            ) : null}
          </Panel>
        ))}
      </div>
    </>
  );
}
