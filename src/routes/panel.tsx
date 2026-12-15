import { Link, Outlet, createFileRoute } from "@tanstack/react-router";
import {
  BarChart3,
  CalendarDays,
  ClipboardList,
  Inbox,
  Puzzle,
  QrCode,
  Settings,
  Sun,
  Users,
} from "lucide-react";

import { AppHeader, AppShell } from "@/components/app-header";
import { AppSidebar, type NavGroup } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { COMPANY } from "@/lib/demo-data";
import { PanelProvider, usePanel } from "@/lib/panel-store";

export const Route = createFileRoute("/panel")({
  component: PanelLayout,
});

function PanelLayout() {
  return (
    <PanelProvider>
      <SidebarProvider>
        <PanelShell />
      </SidebarProvider>
    </PanelProvider>
  );
}

function PanelShell() {
  const { approvals } = usePanel();
  const groups: NavGroup[] = [
    {
      label: "Günlük iş",
      items: [
        { title: "Bugün", to: "/panel", icon: Sun },
        { title: "Onaylar", to: "/panel/onaylar", icon: Inbox, badge: approvals.length },
        { title: "Puantaj", to: "/panel/puantaj", icon: ClipboardList },
      ],
    },
    {
      label: "Ekip",
      items: [
        { title: "Çalışanlar", to: "/panel/calisanlar", icon: Users },
        { title: "Vardiyalar", to: "/panel/vardiyalar", icon: CalendarDays },
        { title: "Raporlar", to: "/panel/raporlar", icon: BarChart3 },
      ],
    },
    {
      label: "Kurulum",
      items: [
        { title: "QR Noktaları", to: "/panel/qr-noktalari", icon: QrCode },
        { title: "Eklentiler", to: "/panel/eklentiler", icon: Puzzle },
        { title: "Ayarlar", to: "/panel/ayarlar", icon: Settings },
      ],
    },
  ];

  return (
    <AppShell
      sidebar={<AppSidebar groups={groups} home="/panel" subtitle={COMPANY.name} />}
      header={
        <AppHeader title={COMPANY.today} initials={COMPANY.adminInitials}>
          <Link
            to="/panel/ayarlar"
            className="hidden rounded-full bg-warning-soft px-3 py-1 text-xs font-semibold text-warning hover:underline sm:inline-flex"
          >
            Deneme: {COMPANY.trialDaysLeft} gün kaldı
          </Link>
        </AppHeader>
      }
    >
      <Outlet />
    </AppShell>
  );
}
