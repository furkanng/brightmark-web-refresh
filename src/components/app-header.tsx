import type { ReactNode } from "react";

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
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-background/85 px-3 backdrop-blur-md sm:px-6">
      <SidebarTrigger aria-label="Menüyü aç veya kapat" />
      <p className="min-w-0 truncate text-sm font-semibold text-foreground">{title}</p>
      <div className="ml-auto flex shrink-0 items-center gap-3">
        {children}
        <span
          aria-hidden="true"
          className="inline-flex size-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground"
        >
          {initials}
        </span>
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
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto w-full min-w-0 max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
