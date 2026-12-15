import { CalendarCheck, Clock4, FileText, ShieldAlert, UserPlus, type LucideIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import type { Approval, ApprovalType } from "@/lib/demo-data";
import { usePanel } from "@/lib/panel-store";

import { Tone, type ToneName } from "./panel-ui";

export const APPROVAL_TYPES: Record<
  ApprovalType,
  { label: string; icon: LucideIcon; tone: ToneName; accept: string; reject: string }
> = {
  izin: { label: "İzin", icon: CalendarCheck, tone: "info", accept: "Onayla", reject: "Reddet" },
  mesai: { label: "Fazla mesai", icon: Clock4, tone: "info", accept: "Onayla", reject: "Reddet" },
  supheli: {
    label: "Şüpheli kayıt",
    icon: ShieldAlert,
    tone: "warning",
    accept: "Kaydı kabul et",
    reject: "Kaydı geçersiz say",
  },
  kayit: { label: "Yeni çalışan", icon: UserPlus, tone: "success", accept: "Onayla", reject: "Reddet" },
  belge: { label: "Belge", icon: FileText, tone: "neutral", accept: "Onayla", reject: "Reddet" },
};

export function ApprovalCard({ approval }: { approval: Approval }) {
  const { resolveApproval, restoreApproval } = usePanel();
  const meta = APPROVAL_TYPES[approval.type];
  const Icon = meta.icon;

  const decide = (accepted: boolean) => {
    resolveApproval(approval.id);
    toast(`${approval.person}: ${accepted ? "kabul edildi" : "reddedildi"}`, {
      description: approval.title,
      action: { label: "Geri al", onClick: () => restoreApproval(approval) },
    });
  };

  return (
    <article className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center">
      <div className="flex min-w-0 flex-1 gap-3">
        <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="font-sans text-[0.95rem] font-semibold text-foreground">
              {approval.person}
            </h3>
            <Tone tone={meta.tone}>{meta.label}</Tone>
            <span className="text-xs text-muted-foreground">{approval.when}</span>
          </div>
          <p className="mt-0.5 text-sm font-medium text-foreground">{approval.title}</p>
          <p className="text-sm text-muted-foreground">{approval.detail}</p>
        </div>
      </div>
      <div className="flex shrink-0 gap-2 sm:flex-col lg:flex-row">
        <Button size="sm" onClick={() => decide(true)}>
          {meta.accept}
        </Button>
        <Button size="sm" variant="outline" onClick={() => decide(false)}>
          {meta.reject}
        </Button>
      </div>
    </article>
  );
}
