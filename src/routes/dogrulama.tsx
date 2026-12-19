import { createFileRoute } from "@tanstack/react-router";
import { DemoFlow } from "@/components/demo-flow";
import { siteHead } from "@/lib/seo";
export const Route = createFileRoute("/dogrulama")({
  head: () => siteHead("Doğrulama · Nova PDKS", "Nova PDKS · Doğrulama örnek ekranı."),
  component: Page,
});
function Page() {
  return <DemoFlow kind="dogrulama" />;
}
