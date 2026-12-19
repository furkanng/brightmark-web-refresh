import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Bell } from "lucide-react";
import { Button } from "./ui/button";
import { useDemo } from "@/lib/workspace-store";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

import { SidebarTrigger } from "@/components/ui/sidebar";

export function AppHeader({
  title,
  initials,
  children,
}: {
  title: string;
  initials: string;
  children?: ReactNode;
}) {
  const admin = useRouterState({ select: (s) => s.location.pathname.startsWith("/yonetim") });
  const { records } = useDemo();
  const unread = records.filter(
    (r) => r.section === "bildirimler" && r.tab === "liste" && r.state !== "Okundu" && !r.archived,
  ).length;
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-background/85 px-3 backdrop-blur-md sm:px-6">
      <SidebarTrigger aria-label="Menüyü aç veya kapat" />
      <p className="min-w-0 truncate text-sm font-semibold text-foreground">{title}</p>
      <div className="ml-auto flex shrink-0 items-center gap-3">
        {children}
        {!admin ? (
          <Button asChild variant="ghost" size="icon" className="relative">
            <Link to="/panel/bildirimler" aria-label={`Bildirimler (${unread} okunmamış)`}>
              <Bell />
              {unread ? (
                <span className="absolute top-0 right-0 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                  {unread}
                </span>
              ) : null}
            </Link>
          </Button>
        ) : null}
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="Hesap menüsü"
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground"
          >
            {initials}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link to="/hesap">Hesabım</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to={admin ? "/panel" : "/yonetim"}>
                {admin ? "Firma örneğini aç" : "Süper admin örneğini aç"}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/giris">Örnek oturumdan çık</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

export function AppShell({
  sidebar,
  header,
  children,
}: {
  sidebar: ReactNode;
  header: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full min-w-0">
      {sidebar}
      <div className="flex min-w-0 flex-1 flex-col">
        {header}
        <div className="border-b bg-accent/50 px-4 py-2 text-center text-xs text-muted-foreground">
          Örnek çalışma alanı · Gerçek işlem yapılmaz · Yenilemede değişiklikler sıfırlanır
        </div>
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto w-full min-w-0 max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
