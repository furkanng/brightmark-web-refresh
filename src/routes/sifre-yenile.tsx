import { createFileRoute } from "@tanstack/react-router";
import { DemoFlow } from "@/components/demo-flow";
import { siteHead } from "@/lib/seo";
export const Route = createFileRoute("/sifre-yenile")({
  head: () => siteHead("Şifre yenileme · Nova PDKS", "Nova PDKS · Şifre yenileme örnek ekranı."),
  component: Page,
});
function Page() {
  return <DemoFlow kind="sifre" />;
}
