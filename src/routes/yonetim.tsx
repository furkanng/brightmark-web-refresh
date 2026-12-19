import { Outlet, createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Package,
  ReceiptText,
  LayoutDashboard,
  LifeBuoy,
  Settings,
  ShieldCheck,
  History,
  CreditCard,
} from "lucide-react";

import { AppHeader, AppShell } from "@/components/app-header";
import { AppSidebar, type NavGroup } from "@/components/app-sidebar";
import { Tone } from "@/components/panel-ui";
import { SidebarProvider } from "@/components/ui/sidebar";
import { usePlatform } from "@/lib/platform-store";

export const Route = createFileRoute("/yonetim")({
  component: AdminLayout,
});

const groups: NavGroup[] = [
  {
    label: "Platform",
    items: [
      { title: "Genel bakış", to: "/yonetim/genel", icon: LayoutDashboard },
      { title: "Firmalar", to: "/yonetim", icon: Building2 },
      { title: "Paketler", to: "/yonetim/paketler", icon: Package },
      {
        title: "Ödemeler",
        to: "/yonetim/odemeler",
        icon: ReceiptText,
      },
      { title: "Faturalama", to: "/yonetim/faturalama", icon: CreditCard },
      { title: "Destek", to: "/yonetim/destek", icon: LifeBuoy },
      { title: "Platform ayarları", to: "/yonetim/platform", icon: Settings },
      { title: "Veri ve gizlilik", to: "/yonetim/gizlilik", icon: ShieldCheck },
      { title: "İşlem kayıtları", to: "/yonetim/kayitlar", icon: History },
    ],
  },
];

function AdminLayout() {
  return (
    <SidebarProvider>
      <AppShell
        sidebar={<AppSidebar groups={groups} home="/yonetim" subtitle="Süper admin" />}
        header={
          <AppHeader title="Platform yönetimi" initials="FG">
            <Tone tone="info" className="hidden sm:inline-flex">
              Süper admin
            </Tone>
          </AppHeader>
        }
      >
        <Outlet />
      </AppShell>
    </SidebarProvider>
  );
}
