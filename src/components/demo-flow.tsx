import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import logo from "@/assets/nova-pdks-mark.png.asset.json";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Panel } from "./panel-ui";
export type FlowKind = "sifre" | "dogrulama" | "eslestirme" | "davet" | "iletisim" | "silme";
const COPY: Record<
  FlowKind,
  {
    title: string;
    description: string;
    fields: { key: string; label: string; type?: string }[];
    next: string;
    success: string;
  }
> = {
  sifre: {
    title: "Şifrenizi yenileyin",
    description: "Örnek şifre yenileme akışı. SMS gönderilmez veya gerçek şifre değiştirilmez.",
    fields: [{ key: "phone", label: "Telefon numaranız", type: "tel" }],
    next: "Örnek doğrulamaya geç",
    success: "Örnek şifre yenileme tamamlandı",
  },
  dogrulama: {
    title: "Hesabınızı doğrulayın",
    description:
      "İki adımlı doğrulama ve e-posta doğrulaması için örnek ekran. Gerçek doğrulama yapılmaz.",
    fields: [{ key: "code", label: "Örnek doğrulama kodu" }],
    next: "Örnek kodu doğrula",
    success: "Örnek doğrulama tamamlandı",
  },
  eslestirme: {
    title: "Ekranı eşleştirin",
    description: "Panelinizden aldığınız kodun girileceği örnek ekran. Gerçek cihaz eşleştirilmez.",
    fields: [{ key: "code", label: "Örnek eşleştirme kodu" }],
    next: "Örnek ekranı eşleştir",
    success: "Örnek ekran hazır",
  },
  davet: {
    title: "Atlas Ambalaj'a katılın",
    description:
      "Çalışan davetinin örnek görünümü. Gerçek hesap oluşturulmaz veya uygulama indirilmez.",
    fields: [
      { key: "name", label: "Ad soyad" },
      { key: "phone", label: "Telefon numaranız", type: "tel" },
    ],
    next: "Örnek katılımı tamamla",
    success: "Örnek katılım tamamlandı",
  },
  iletisim: {
    title: "Bizimle iletişime geçin",
    description:
      "Bu form yalnızca tasarım örneğidir. Mesaj gönderilmez; gerçek iletişim bilgisi girmeyin.",
    fields: [
      { key: "name", label: "Ad soyad" },
      { key: "email", label: "E-posta", type: "email" },
      { key: "message", label: "Örnek mesaj", type: "textarea" },
    ],
    next: "Örnek mesajı önizle",
    success: "Mesaj önizlemesi hazır · Gönderilmedi",
  },
  silme: {
    title: "Hesap ve veri talebi",
    description:
      "Hesap silme ve veri başvurusu için örnek ekran. Hiçbir veri silinmez ve talep gönderilmez.",
    fields: [
      { key: "name", label: "Ad soyad" },
      { key: "phone", label: "Telefon numaranız", type: "tel" },
      { key: "message", label: "Örnek talep", type: "textarea" },
    ],
    next: "Örnek talebi önizle",
    success: "Talep önizlemesi hazır · Gönderilmedi",
  },
};
export function DemoFlow({ kind }: { kind: FlowKind }) {
  const copy = COPY[kind];
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  return (
    <div className="bg-hero-wash flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <Link to="/" className="mb-6 flex items-center gap-2">
        <img src={logo.url} width={40} height={40} alt="" />
        <span className="font-display text-xl font-semibold">Nova PDKS</span>
      </Link>
      <Panel className="w-full max-w-lg p-6 sm:p-8">
        {step === 2 ? (
          <div className="text-center">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-success-soft text-success">
              <Check />
            </span>
            <h1 className="mt-5 text-2xl font-semibold">{copy.success}</h1>
            <div className="mt-5 rounded-xl bg-muted p-4 text-left text-sm">
              {Object.entries(values)
                .filter(([key]) => key !== "password")
                .map(([key, value]) => (
                  <p key={key} className="break-words">
                    {copy.fields.find((f) => f.key === key)?.label ?? "Örnek bilgi"}: {value}
                  </p>
                ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Bu işlem yalnızca tasarım gösterimidir.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setStep(0);
                  setError("");
                }}
              >
                Baştan dene
              </Button>
              <Button asChild>
                {kind === "eslestirme" ? (
                  <Link to="/kiosk">QR ekranını aç</Link>
                ) : (
                  <Link to="/panel">Örnek panele geç</Link>
                )}
              </Button>
            </div>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-semibold">
              {step === 1 ? "Örnek doğrulama" : copy.title}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">{copy.description}</p>
            {["dogrulama", "eslestirme"].includes(kind) || step === 1 ? (
              <p className="mt-4 rounded-lg bg-accent p-3 text-sm">
                Denemek için kod: <strong>123456</strong>
              </p>
            ) : null}
            <form
              className="mt-6 space-y-4"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                const fields =
                  step === 1
                    ? [
                        { key: "code", label: "Örnek doğrulama kodu" },
                        { key: "password", label: "Yeni örnek şifre" },
                      ]
                    : copy.fields;
                if (fields.some((f) => !values[f.key]?.trim())) {
                  setError("Lütfen bütün alanları doldurun.");
                  return;
                }
                if (
                  (step === 1 || ["dogrulama", "eslestirme"].includes(kind)) &&
                  values["code"] !== "123456"
                ) {
                  setError("Örnek kod 123456 olmalı.");
                  return;
                }
                if (step === 1 && (values["password"]?.length ?? 0) < 8) {
                  setError("Örnek şifre en az 8 karakter olmalı.");
                  return;
                }
                if (
                  kind === "iletisim" &&
                  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values["email"] ?? "")
                ) {
                  setError("Geçerli biçimde bir örnek e-posta yazın.");
                  return;
                }
                setError("");
                setStep(kind === "sifre" && step === 0 ? 1 : 2);
              }}
            >
              {(step === 1
                ? [
                    { key: "code", label: "Örnek doğrulama kodu", type: "text" },
                    { key: "password", label: "Yeni örnek şifre", type: "password" },
                  ]
                : copy.fields
              ).map((f) => (
                <div key={f.key} className="space-y-2">
                  <Label htmlFor={`flow-${f.key}`}>{f.label}</Label>
                  {f.type === "textarea" ? (
                    <Textarea
                      id={`flow-${f.key}`}
                      value={values[f.key] ?? ""}
                      onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
                    />
                  ) : (
                    <Input
                      id={`flow-${f.key}`}
                      type={f.type ?? "text"}
                      value={values[f.key] ?? ""}
                      onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
                    />
                  )}
                </div>
              ))}
              {error ? (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              ) : null}
              <Button className="w-full" type="submit">
                {step === 1 ? "Örnek şifreyi yenile" : copy.next}
                <ArrowRight />
              </Button>
            </form>
            <Button asChild variant="ghost" className="mt-4 w-full">
              <Link to="/giris">Giriş ekranına dön</Link>
            </Button>
          </>
        )}
      </Panel>
    </div>
  );
}
