import { createFileRoute } from "@tanstack/react-router";
import { DemoFlow } from "@/components/demo-flow";
import { siteHead } from "@/lib/seo";
export const Route = createFileRoute("/iletisim")({
  head: () => siteHead("İletişim · Nova PDKS", "Nova PDKS · İletişim örnek ekranı."),
  component: Page,
});
function Page() {
  return <DemoFlow kind="iletisim" />;
}
