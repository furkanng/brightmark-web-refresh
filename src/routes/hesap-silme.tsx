import { createFileRoute } from "@tanstack/react-router";
import { DemoFlow } from "@/components/demo-flow";
import { siteHead } from "@/lib/seo";
export const Route = createFileRoute("/hesap-silme")({
  head: () =>
    siteHead("Hesap ve veri talebi · Nova PDKS", "Nova PDKS · Hesap ve veri talebi örnek ekranı."),
  component: Page,
});
function Page() {
  return <DemoFlow kind="silme" />;
}
