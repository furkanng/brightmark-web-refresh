import { createFileRoute } from "@tanstack/react-router";
import { DemoFlow } from "@/components/demo-flow";
import { siteHead } from "@/lib/seo";
export const Route = createFileRoute("/kiosk-eslestir")({
  head: () =>
    siteHead("Ekran eşleştirme · Nova PDKS", "Nova PDKS · Ekran eşleştirme örnek ekranı."),
  component: Page,
});
function Page() {
  return <DemoFlow kind="eslestirme" />;
}
