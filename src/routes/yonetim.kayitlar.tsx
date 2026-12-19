import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { WorkspacePage } from "@/components/workspace-page";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/yonetim/kayitlar")({
  validateSearch: z.object({
    sekme: z.string().optional(),
    q: z.string().optional(),
    durum: z.string().optional(),
    sayfa: z.number().optional(),
  }),
  head: () =>
    pageHead("Platform işlem kayıtları", "Nova PDKS · Platform işlem kayıtları ve örnek işlemler."),
  component: Page,
});
function Page() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <WorkspacePage
      sectionKey="admin-kayitlar"
      search={search}
      onSearch={(next) => {
        void navigate({ to: ".", search: next, replace: true, resetScroll: false });
      }}
    />
  );
}
