import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader, Panel, PanelTitle, Tone } from "@/components/panel-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useDemo } from "@/lib/workspace-store";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/hesap")({
  head: () => pageHead("Hesabım", "Örnek profil ve hesap tercihleri."),
  component: AccountPage,
});
function AccountPage() {
  const { records, save } = useDemo();
  const profile = records.find((r) => r.id === "demo-profile");
  const [name, setName] = useState(profile?.values["name"] ?? "Furkan");
  const [phone, setPhone] = useState(profile?.values["phone"] ?? "0537 333 34 34");
  const [security, setSecurity] = useState(profile?.values["security"] === "Açık");
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Button asChild variant="ghost" className="mb-5">
        <Link to="/panel">← Panele dön</Link>
      </Button>
      <PageHeader
        title="Hesabım"
        description="Örnek profil. Güvenlik değişiklikleri gerçek hesaplara uygulanmaz."
      />
      <div className="space-y-6">
        <Panel>
          <PanelTitle>Profil bilgileri</PanelTitle>
          <form
            className="space-y-4 p-5 pt-0"
            onSubmit={(e) => {
              e.preventDefault();
              save({
                id: "demo-profile",
                section: "hesap",
                tab: "profil",
                values: { name: name.trim(), phone, security: security ? "Açık" : "Kapalı" },
                state: "Aktif",
                archived: false,
                history: ["Örnek profil güncellendi"],
                replies: [],
                attachment: "",
              });
              toast.success("Örnek profil kaydedildi");
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="profile-name">Adınız</Label>
              <Input
                id="profile-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="profile-phone">Telefon</Label>
              <Input
                id="profile-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="profile-security">İki adımlı doğrulama örneği</Label>
              <Switch id="profile-security" checked={security} onCheckedChange={setSecurity} />
            </div>
            <Tone tone="neutral">Gerçek güvenlik sağlamaz</Tone>
            <div className="flex flex-wrap gap-2">
              <Button type="submit">Kaydet</Button>
              <Button asChild variant="outline">
                <Link to="/sifre-yenile">Şifre yenileme örneği</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/dogrulama">Doğrulama örneği</Link>
              </Button>
            </div>
          </form>
        </Panel>
        <Panel className="p-5">
          <h2 className="font-semibold">Oturumlar</h2>
          <p className="mt-2 text-sm text-muted-foreground">Bu tarayıcı · Örnek oturum</p>
          <Button asChild variant="outline" className="mt-4">
            <Link to="/giris">Örnek oturumdan çık</Link>
          </Button>
        </Panel>
      </div>
    </div>
  );
}
