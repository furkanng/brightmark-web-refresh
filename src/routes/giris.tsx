import { Link, createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";

import logo from "@/assets/nova-pdks-mark.png.asset.json";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { siteHead } from "@/lib/seo";

export const Route = createFileRoute("/giris")({
  validateSearch: z.object({ mod: z.string().optional() }),
  head: () =>
    siteHead(
      "Giriş yap · Nova PDKS",
      "Nova PDKS yönetim paneline telefon numaranız ve şifrenizle girin.",
    ),
  component: LoginPage,
});

/** "5373333434" -> "537 333 34 34"; drops a leading 0 and anything that is not a digit. */
function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").replace(/^0+/, "").slice(0, 10);
  return [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 8), digits.slice(8, 10)]
    .filter(Boolean)
    .join(" ");
}

function LoginPage() {
  const { mod } = Route.useSearch();
  const navigate = Route.useNavigate();
  const signup = mod === "kayit";
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (signup && company.trim().length < 2) return setError("Firma adını yazın.");
    if (phone.replaceAll(" ", "").length !== 10)
      return setError("Telefon numarası 10 haneli olmalı.");
    if (password.length < 8) return setError("Şifre en az 8 karakter olmalı.");
    void navigate({ to: "/panel" });
  };

  return (
    <div className="bg-hero-wash flex min-h-screen flex-col items-center justify-center bg-background px-4 py-10">
      <Link to="/" className="mb-6 flex items-center gap-2">
        <img src={logo.url} alt="" width={44} height={44} className="size-11" />
        <span className="font-display text-2xl font-semibold text-foreground">Nova PDKS</span>
      </Link>
      <div className="w-full max-w-md rounded-3xl border bg-card p-6 shadow-soft sm:p-8">
        <h1 className="text-2xl font-semibold text-foreground">
          {signup ? "14 gün ücretsiz deneyin" : "Yönetim paneline giriş"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {signup
            ? "Kart bilgisi gerekmez. Bir dakikada hesabınız hazır."
            : "Çalışanlar mobil uygulamadan giriş yapar."}
        </p>
        <p className="mt-4 rounded-lg bg-accent p-3 text-sm text-accent-foreground">
          Örnek giriş ekranı. Gerçek hesap açılmaz, şifre doğrulanmaz. Gerçek şifrenizi kullanmayın.
        </p>
        <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
          {signup ? (
            <div className="space-y-1.5">
              <Label htmlFor="company">{signup ? "Firma adınız" : "Firma"}</Label>
              <Input
                id="company"
                className="h-11"
                autoComplete="organization"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Örn. Atlas Ambalaj"
              />
            </div>
          ) : null}
          <div className="space-y-1.5">
            <Label htmlFor="phone">Telefon numaranız</Label>
            <div className="flex gap-2">
              <span className="inline-flex h-11 items-center rounded-md border bg-muted px-3 text-sm font-medium text-foreground">
                +90
              </span>
              <Input
                id="phone"
                className="h-11"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                value={phone}
                onChange={(e) => setPhone(formatPhone(e.target.value))}
                placeholder="537 333 34 34"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">{signup ? "Bir şifre belirleyin" : "Şifre"}</Label>
            <Input
              id="password"
              className="h-11"
              type="password"
              autoComplete={signup ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error ? (
            <p role="alert" className="text-sm font-medium text-destructive">
              {error}
            </p>
          ) : null}
          <Button type="submit" className="h-12 w-full text-base">
            {signup ? "Hesabımı oluştur" : "Giriş yap"}
          </Button>
        </form>
        <div className="mt-4 flex flex-col gap-2">
          <Button asChild variant="outline">
            <Link to="/panel">Örnek paneli aç</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link to="/yonetim">Süper admin örneği</Link>
          </Button>
          <Link
            to="/sifre-yenile"
            className="text-center text-sm font-medium text-primary hover:underline"
          >
            Şifremi unuttum
          </Link>
        </div>
        <p className="mt-5 text-center text-sm text-muted-foreground">
          {signup ? "Zaten hesabınız var mı? " : "Hesabınız yok mu? "}
          <Link
            to="/giris"
            search={signup ? {} : { mod: "kayit" }}
            className="font-semibold text-primary hover:underline"
          >
            {signup ? "Giriş yapın" : "Ücretsiz deneyin"}
          </Link>
        </p>
      </div>
    </div>
  );
}
