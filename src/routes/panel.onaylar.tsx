import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { DemoApprovalInbox } from "@/components/demo-approval-inbox";
import { APPROVAL_TYPES, ApprovalCard } from "@/components/approval-card";
import { EmptyState, FilterChips, PageHeader, Panel } from "@/components/panel-ui";
import type { ApprovalType } from "@/lib/demo-data";
import { usePanel } from "@/lib/panel-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/panel/onaylar")({
  validateSearch: z.object({ tur: z.string().optional() }),
  head: () =>
    pageHead(
      "Onaylar",
      "İzin, fazla mesai, şüpheli kayıt, yeni çalışan ve belge onayları tek listede.",
    ),
  component: ApprovalsPage,
});

function ApprovalsPage() {
  const { approvals } = usePanel();
  const { tur } = Route.useSearch();
  const navigate = Route.useNavigate();
  const active = tur && tur in APPROVAL_TYPES ? tur : "tumu";
  const visible = active === "tumu" ? approvals : approvals.filter((a) => a.type === active);

  const options = [
    { value: "tumu", label: "Tümü", count: approvals.length },
    ...(Object.keys(APPROVAL_TYPES) as ApprovalType[]).map((type) => ({
      value: type,
      label: APPROVAL_TYPES[type].label,
      count: approvals.filter((a) => a.type === type).length,
    })),
  ];

  return (
    <>
      <PageHeader
        title="Onaylar"
        description="Karar vermeniz gereken her şey burada. Yanlış bastıysanız çıkan bildirimden geri alabilirsiniz."
      />
      <FilterChips
        label="Onay türü"
        options={options}
        value={active}
        onChange={(value) =>
          void navigate({
            to: ".",
            search: (prev) => ({ ...prev, tur: value === "tumu" ? undefined : value }),
            replace: true,
          })
        }
      />
      <div className="mt-4">
        {visible.length === 0 ? (
          <EmptyState title="Hepsi tamam" text="Bu başlıkta bekleyen bir onay kalmadı." />
        ) : (
          <Panel className="divide-y">
            {visible.map((approval) => (
              <ApprovalCard key={approval.id} approval={approval} />
            ))}
          </Panel>
        )}
      </div>
      <DemoApprovalInbox />
    </>
  );
}
