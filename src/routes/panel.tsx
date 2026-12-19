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
  CalendarCheck,
  Coffee,
  FileText,
  Wallet,
  LifeBuoy,
  ShieldCheck,
  Monitor,
  Workflow,
  History,
  CreditCard,
} from "lucide-react";

import { AppHeader, AppShell } from "@/components/app-header";
import { AppSidebar, type NavGroup } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { COMPANY } from "@/lib/demo-data";
import { usePanel } from "@/lib/panel-store";

export const Route = createFileRoute("/panel")({
  component: PanelLayout,
});

function PanelLayout() {
  return (
    <SidebarProvider>
      <PanelShell />
    </SidebarProvider>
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
        { title: "İzinler", to: "/panel/izinler", icon: CalendarCheck },
        { title: "Molalar", to: "/panel/molalar", icon: Coffee },
        { title: "Mesai ve telafi", to: "/panel/mesailer", icon: ClipboardList },
        { title: "Belgeler", to: "/panel/belgeler", icon: FileText },
        { title: "Bordro", to: "/panel/bordro", icon: Wallet },
      ],
    },
    {
      label: "Kurulum",
      items: [
        { title: "QR Noktaları", to: "/panel/qr-noktalari", icon: QrCode },
        { title: "Eklentiler", to: "/panel/eklentiler", icon: Puzzle },
        { title: "Destek", to: "/panel/destek", icon: LifeBuoy },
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
