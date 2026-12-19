import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { SiteShell } from "@/components/site-shell";
import { FilterChips, Panel } from "@/components/panel-ui";
import { siteHead } from "@/lib/seo";
export const Route = createFileRoute("/yasal")({
  validateSearch: z.object({ metin: z.string().optional() }),
  head: () =>
    siteHead("Yasal metinler · Nova PDKS", "Gizlilik ve kullanım koşullarının örnek görünümü."),
  component: Page,
});
function Page() {
  const { metin } = Route.useSearch();
  const navigate = Route.useNavigate();
  const options = [
    { value: "gizlilik", label: "Gizlilik" },
    { value: "kosullar", label: "Kullanım koşulları" },
    { value: "aydinlatma", label: "Aydınlatma" },
    { value: "alt-isleyenler", label: "Alt işleyenler" },
  ];
  const active = options.find((o) => o.value === metin) ?? options[0]!;
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="mb-6 text-4xl font-semibold">Yasal metinler</h1>
        <FilterChips
          label="Metin"
          options={options}
          value={active.value}
          onChange={(value) => {
            void navigate({ to: ".", search: { metin: value } });
          }}
        />
        <Panel className="mt-6 p-6 sm:p-8">
          <p className="mb-6 rounded-lg bg-warning-soft p-3 text-sm text-warning">
            Bu sayfa tasarım taslağıdır. Hukuki metin veya uyumluluk beyanı değildir; yayından önce
            gerçek metinleriniz eklenmelidir.
          </p>
          <h2 className="text-2xl font-semibold">{active.label}</h2>
          <p className="mt-2 text-sm text-muted-foreground">Son güncelleme: örnek sürüm</p>
          {["Kapsam", "Taraflar ve iletişim", "Verilerin kullanımı", "Haklar ve başvuru"].map(
            (heading, i) => (
              <section key={heading} className="mt-7">
                <h3 className="text-lg font-semibold">
                  {i + 1}. {heading}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Bu bölümde firmanızın onayladığı {active.label.toLocaleLowerCase("tr-TR")} metni
                  yer alacaktır. Ekran düzenini göstermek amacıyla örnek açıklama kullanılmıştır.
                </p>
              </section>
            ),
          )}
        </Panel>
      </div>
    </SiteShell>
  );
}
