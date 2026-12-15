import { Link, useRouterState, type LinkProps } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";

import logo from "@/assets/nova-pdks-mark.png.asset.json";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

export interface NavItem {
  title: string;
  to: NonNullable<LinkProps["to"]>;
  icon: LucideIcon;
  badge?: number;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export function AppSidebar({
  groups,
  home,
  subtitle,
}: {
  groups: NavGroup[];
  home: NonNullable<LinkProps["to"]>;
  subtitle: string;
}) {
  const { setOpenMobile } = useSidebar();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const current = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-3 pt-4 pb-2">
        <Link
          to={home}
          onClick={() => setOpenMobile(false)}
          className="flex items-center gap-2.5 rounded-lg px-1 py-1 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          <img src={logo.url} alt="" width={36} height={36} className="size-9 shrink-0" />
          <span className="min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="block font-display text-lg leading-tight font-semibold text-foreground">
              Nova PDKS
            </span>
            <span className="block truncate text-xs text-muted-foreground">{subtitle}</span>
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {groups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton
                      asChild
                      isActive={current === item.to}
                      tooltip={item.title}
                      className="h-10 text-[0.925rem] font-medium"
                    >
                      <Link to={item.to} onClick={() => setOpenMobile(false)}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                    {item.badge ? (
                      <SidebarMenuBadge className="top-2.5 rounded-full bg-primary px-1.5 text-primary-foreground peer-hover/menu-button:text-primary-foreground peer-data-[active=true]/menu-button:text-primary-foreground">
                        {item.badge}
                      </SidebarMenuBadge>
                    ) : null}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="px-3 pb-4 group-data-[collapsible=icon]:hidden">
        <Link to="/" className="text-xs text-muted-foreground hover:text-foreground hover:underline">
          ← Tanıtım sitesine dön
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
