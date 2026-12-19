import type { ReactNode } from "react";

import type { Presence } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

export type ToneName = "success" | "warning" | "danger" | "info" | "neutral";

const toneClasses: Record<ToneName, string> = {
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-destructive",
  info: "bg-accent text-accent-foreground",
  neutral: "bg-muted text-muted-foreground",
};

export function Tone({
  tone,
  children,
  className,
}: {
  tone: ToneName;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export const PRESENCE: Record<Presence, { label: string; tone: ToneName }> = {
  iceride: { label: "İçeride", tone: "success" },
  molada: { label: "Molada", tone: "info" },
  cikti: { label: "Çıktı", tone: "neutral" },
  gelmedi: { label: "Gelmedi", tone: "danger" },
  izinli: { label: "İzinli", tone: "neutral" },
  planli: { label: "Vardiyası başlamadı", tone: "neutral" },
};

export function PresenceBadge({ presence }: { presence: Presence }) {
  const p = PRESENCE[presence];
  return <Tone tone={p.tone}>{p.label}</Tone>;
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">{title}</h1>
        {description ? (
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <section className={cn("relative rounded-2xl border bg-card shadow-soft", className)}>{children}</section>
  );
}

export function PanelTitle({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-3">
      <h2 className="text-base font-semibold text-foreground">{children}</h2>
      {aside}
    </div>
  );
}

export function Initials({ name, className }: { name: string; className?: string }) {
  const letters = name
    .split(" ")
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join("");
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground",
        className,
      )}
    >
      {letters}
    </span>
  );
}

export interface ChipOption {
  value: string;
  label: string;
  count?: number;
}

/** Single-choice filter row; the first option is the "everything" choice. */
export function FilterChips({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: ChipOption[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden",
              active
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-accent",
            )}
          >
            {option.label}
            {option.count !== undefined ? (
              <span className={cn("text-xs", active ? "opacity-80" : "text-muted-foreground")}>
                {option.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-dashed bg-card px-6 py-12 text-center">
      <p className="font-display text-lg font-semibold text-foreground">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
    </div>
  );
}
