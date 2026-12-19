import { createFileRoute } from "@tanstack/react-router";
import { DemoFlow } from "@/components/demo-flow";
import { siteHead } from "@/lib/seo";
export const Route = createFileRoute("/davet")({
  head: () => siteHead("Çalışan daveti · Nova PDKS", "Nova PDKS · Çalışan daveti örnek ekranı."),
  component: Page,
});
function Page() {
  return <DemoFlow kind="davet" />;
}
