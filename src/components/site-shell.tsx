import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import logo from "@/assets/nova-pdks-mark.png.asset.json";
import { Button } from "@/components/ui/button";

const linkClass =
  "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-2 px-4 sm:px-6">
          <Link to="/" className="mr-2 flex shrink-0 items-center gap-2">
            <img
              src={logo.url}
              alt=""
              width={36}
              height={36}
              className="size-9"
              fetchPriority="high"
            />
            <span className="font-display text-lg font-semibold text-foreground">Nova PDKS</span>
          </Link>
          <nav aria-label="Site" className="hidden items-center sm:flex">
            <Link to="/ozellikler" className={linkClass}>
              Özellikler
            </Link>
            <Link to="/fiyatlar" className={linkClass}>
              Fiyatlar
            </Link>
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/giris">Giriş yap</Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/giris" search={{ mod: "kayit" }}>
                Ücretsiz deneyin
              </Link>
            </Button>
          </div>
        </div>
        <nav aria-label="Site (mobil)" className="flex border-t px-2 sm:hidden">
          <Link to="/ozellikler" className={linkClass}>
            Özellikler
          </Link>
          <Link to="/fiyatlar" className={linkClass}>
            Fiyatlar
          </Link>
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t bg-card">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 Nova PDKS · Örnek tanıtım sitesi</p>
          <nav aria-label="Alt bağlantılar" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/iletisim" className="hover:text-foreground">
              İletişim
            </Link>
            <Link to="/yasal" className="hover:text-foreground">
              Yasal metinler
            </Link>
            <Link to="/hesap-silme" className="hover:text-foreground">
              Hesap ve veri talebi
            </Link>
            <Link to="/ozellikler" className="hover:text-foreground">
              Özellikler
            </Link>
            <Link to="/fiyatlar" className="hover:text-foreground">
              Fiyatlar
            </Link>
            <Link to="/giris" className="hover:text-foreground">
              Giriş yap
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export function TrialCta() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <div className="bg-brand-gradient rounded-3xl px-6 py-12 text-center text-primary-foreground sm:px-12">
        <h2 className="text-3xl font-semibold sm:text-4xl">14 gün ücretsiz deneyin</h2>
        <p className="mx-auto mt-3 max-w-xl text-base opacity-90">
          Kart bilgisi istemiyoruz. Kodu yazdırıp kapıya asın, ekibiniz bugün okutmaya başlasın.
        </p>
        <Button asChild size="lg" variant="secondary" className="mt-6 h-12 px-8 text-base">
          <Link to="/giris" search={{ mod: "kayit" }}>
            Hemen başlayın
          </Link>
        </Button>
      </div>
    </section>
  );
}
