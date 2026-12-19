import { Link, createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { FilterChips, PageHeader, Panel, PanelTitle } from "@/components/panel-ui";
import { REPORTS } from "@/lib/demo-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/panel/raporlar")({
  validateSearch: z.object({ donem: z.string().optional() }),
  head: () => pageHead("Raporlar", "Devam, geç kalma, fazla mesai ve mola özetleri."),
  component: ReportsPage,
});

function ReportsPage() {
  const { donem } = Route.useSearch();
  const navigate = Route.useNavigate();
  const period = donem === "ay" ? "ay" : "hafta";
  const data = REPORTS[period];
  const max = Math.max(...data.bars.map((b) => b.onTime + b.late + b.absent));

  const tiles = [
    { label: "Devam oranı", value: data.attendanceRate },
    { label: "Toplam geç kalma", value: data.lateTotal },
    { label: "Fazla mesai", value: data.overtimeTotal },
    { label: "Mola aşımı", value: `${data.breakOverruns} kez` },
  ];

  return (
    <>
      <PageHeader
        actions={
          <Button asChild variant="outline">
            <Link to="/panel/rapor-detay">Ayrıntılar ve CSV indir</Link>
          </Button>
        }
        title="Raporlar"
        description="Ekibinizin devam durumunu tek sayfada görün."
      />
      <FilterChips
        label="Dönem"
        options={[
          { value: "hafta", label: "Bu hafta" },
          { value: "ay", label: "Bu ay" },
        ]}
        value={period}
        onChange={(value) =>
          void navigate({
            to: ".",
            search: (prev) => ({ ...prev, donem: value === "ay" ? "ay" : undefined }),
            replace: true,
          })
        }
      />

      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map((tile) => (
          <Panel key={tile.label} className="p-4">
            <p className="text-sm text-muted-foreground">{tile.label}</p>
            <p className="mt-1 font-display text-2xl font-semibold text-foreground">{tile.value}</p>
          </Panel>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Panel>
          <PanelTitle>Devam durumu</PanelTitle>
          <div className="px-5 pb-5">
            <div className="flex h-52 items-end gap-4 border-b pb-px">
              {data.bars.map((bar) => (
                <div key={bar.label} className="flex h-full flex-1 flex-col justify-end">
                  <div
                    className="mx-auto flex w-full max-w-20 flex-col-reverse overflow-hidden rounded-t-lg"
                    style={{ height: `${((bar.onTime + bar.late + bar.absent) / max) * 100}%` }}
                    role="img"
                    aria-label={`${bar.label}: ${bar.onTime} zamanında, ${bar.late} geç, ${bar.absent} gelmedi`}
                  >
                    <div className="bg-primary" style={{ flexGrow: bar.onTime }} />
                    <div className="bg-chart-3" style={{ flexGrow: bar.late }} />
                    <div className="bg-destructive" style={{ flexGrow: bar.absent }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2 flex gap-4 text-center text-xs text-muted-foreground">
              {data.bars.map((bar) => (
                <span key={bar.label} className="flex-1">
                  {bar.label}
                </span>
              ))}
            </div>
            <ul className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
              <li className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-primary" /> Zamanında
              </li>
              <li className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-chart-3" /> Geç kaldı
              </li>
              <li className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-destructive" /> Gelmedi
              </li>
            </ul>
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel>
            <PanelTitle>En çok geç kalanlar</PanelTitle>
            <ul className="divide-y px-5 pb-3 text-sm">
              {data.lateList.map((row) => (
                <li key={row.name} className="flex items-center justify-between gap-3 py-2.5">
                  <span className="font-medium text-foreground">{row.name}</span>
                  <span className="text-muted-foreground">
                    {row.times} kez · {row.total}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel>
            <PanelTitle>Fazla mesai yapanlar</PanelTitle>
            <ul className="divide-y px-5 pb-3 text-sm">
              {data.overtimeList.map((row) => (
                <li key={row.name} className="flex items-center justify-between gap-3 py-2.5">
                  <span className="font-medium text-foreground">{row.name}</span>
                  <span className="text-muted-foreground">{row.total}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </>
  );
}
