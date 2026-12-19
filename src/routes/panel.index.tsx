import { Link, createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, Coffee, LogIn, LogOut } from "lucide-react";

import { ApprovalCard } from "@/components/approval-card";
import { EmptyState, PageHeader, Panel, PanelTitle } from "@/components/panel-ui";
import { COMPANY, FEED, type FeedItem } from "@/lib/demo-data";
import { usePanel } from "@/lib/panel-store";
import { lateMinutes } from "@/lib/puantaj";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/panel/")({
  head: () => pageHead("Bugün", "Bugün kim içeride, kim geç kaldı ve sizi hangi işler bekliyor."),
  component: TodayPage,
});

const feedIcons: Record<FeedItem["kind"], typeof LogIn> = {
  in: LogIn,
  out: LogOut,
  break: Coffee,
  alert: AlertTriangle,
};

function TodayPage() {
  const { employees, approvals, qrPoints } = usePanel();
  const count = (presence: string) =>
    employees.filter((e) => e.active && e.presence === presence).length;
  const late = employees.filter((e) => e.active && lateMinutes(e.shift, e.checkIn) > 0).length;
  const offline = qrPoints.filter((p) => p.screen === "offline");

  const tiles = [
    { label: "İçeride", value: count("iceride"), durum: "iceride", accent: "text-success" },
    { label: "Molada", value: count("molada"), durum: "molada", accent: "text-primary" },
    { label: "Geç kaldı", value: late, durum: "gec", accent: "text-warning" },
    { label: "Gelmedi", value: count("gelmedi"), durum: "gelmedi", accent: "text-destructive" },
    { label: "İzinli", value: count("izinli"), durum: "izinli", accent: "text-muted-foreground" },
  ];

  return (
    <>
      <PageHeader
        title={`İyi günler, ${COMPANY.adminName}`}
        description={`Saat ${COMPANY.now} itibarıyla ${COMPANY.name} ekibinin durumu.`}
      />

      {offline.map((point) => (
        <Link
          key={point.id}
          to="/panel/qr-noktalari"
          className="mb-4 flex items-center gap-3 rounded-2xl border border-warning/30 bg-warning-soft px-4 py-3 text-sm text-warning hover:underline"
        >
          <AlertTriangle className="size-4 shrink-0" aria-hidden="true" />
          <span className="min-w-0 flex-1">
            <strong className="font-semibold">{point.name}:</strong> {point.screenNote}.
          </span>
          <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </Link>
      ))}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {tiles.map((tile) => (
          <Link
            key={tile.durum}
            to="/panel/puantaj"
            search={{ durum: tile.durum }}
            className="group rounded-2xl border bg-card p-4 shadow-soft transition-colors hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            <p className="text-sm font-medium text-muted-foreground">{tile.label}</p>
            <p className={cn("mt-1 font-display text-4xl font-semibold tabular-nums", tile.accent)}>
              {tile.value}
            </p>
            <p className="mt-1 text-xs text-muted-foreground group-hover:text-primary">
              Listeyi gör →
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <Panel>
          <PanelTitle
            aside={
              approvals.length > 0 ? (
                <Link
                  to="/panel/onaylar"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Tümünü gör ({approvals.length})
                </Link>
              ) : null
            }
          >
            Sizi bekleyen işler
          </PanelTitle>
          {approvals.length === 0 ? (
            <div className="px-5 pb-5">
              <EmptyState
                title="Bekleyen iş yok"
                text="Yeni bir talep geldiğinde burada görünür."
              />
            </div>
          ) : (
            <div className="divide-y">
              {approvals.slice(0, 4).map((approval) => (
                <ApprovalCard key={approval.id} approval={approval} />
              ))}
            </div>
          )}
        </Panel>

        <Panel>
          <PanelTitle>Son hareketler</PanelTitle>
          <ol className="space-y-4 px-5 pb-5">
            {FEED.map((item) => {
              const Icon = feedIcons[item.kind];
              return (
                <li key={`${item.time}-${item.person}`} className="flex gap-3 text-sm">
                  <span
                    className={cn(
                      "mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full",
                      item.kind === "alert"
                        ? "bg-warning-soft text-warning"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                  </span>
                  <p className="min-w-0 flex-1 text-foreground">
                    <span className="font-semibold">{item.person}</span> {item.text}
                  </p>
                  <time className="shrink-0 text-xs text-muted-foreground tabular-nums">
                    {item.time}
                  </time>
                </li>
              );
            })}
          </ol>
        </Panel>
      </div>
    </>
  );
}
