import { Outlet, createFileRoute } from "@tanstack/react-router";
import { Building2, Package, ReceiptText } from "lucide-react";

import { AppHeader, AppShell } from "@/components/app-header";
import { AppSidebar, type NavGroup } from "@/components/app-sidebar";
import { Tone } from "@/components/panel-ui";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ORDERS } from "@/lib/platform-data";

export const Route = createFileRoute("/yonetim")({
  component: AdminLayout,
});

const groups: NavGroup[] = [
  {
    label: "Platform",
    items: [
      { title: "Firmalar", to: "/yonetim", icon: Building2 },
      { title: "Paketler", to: "/yonetim/paketler", icon: Package },
      {
        title: "Ödemeler",
        to: "/yonetim/odemeler",
        icon: ReceiptText,
        badge: ORDERS.filter((o) => !o.invoiced).length,
      },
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
