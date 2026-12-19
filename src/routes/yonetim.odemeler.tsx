import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { EmptyState, PageHeader, Panel, PanelTitle, Tone } from "@/components/panel-ui";
import { Button } from "@/components/ui/button";
import { ORDERS, type Order } from "@/lib/platform-data";
import { formatTry, usePlatform } from "@/lib/platform-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/yonetim/odemeler")({
  head: () => pageHead("Ödemeler", "Ödemesi alınan siparişler ve fatura bekleyenler."),
  component: PaymentsPage,
});

function OrderRow({ order, onInvoice }: { order: Order; onInvoice?: () => void }) {
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3">
      <div className="min-w-0">
        <p className="truncate font-semibold text-foreground">{order.company}</p>
        <p className="truncate text-sm text-muted-foreground">
          {order.description} · {order.date} · {order.id}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <span className="font-semibold text-foreground tabular-nums">
          {formatTry(order.amount)}
        </span>
        {onInvoice ? (
          <Button size="sm" onClick={onInvoice}>
            Fatura kesildi
          </Button>
        ) : (
          <Tone tone="success">Faturalandı</Tone>
        )}
      </div>
    </li>
  );
}

function PaymentsPage() {
  const { orders, setOrders } = usePlatform();
  const waiting = orders.filter((o) => !o.invoiced);
  const done = orders.filter((o) => o.invoiced);
  const setInvoiced = (id: string, invoiced: boolean) =>
    setOrders((list) => list.map((o) => (o.id === id ? { ...o, invoiced } : o)));

  return (
    <>
      <PageHeader
        title="Ödemeler"
        description="Ödemesi alınan siparişlerin faturasını kesip burada işaretleyin. Tutarlar KDV hariçtir."
      />
      <Panel>
        <PanelTitle aside={<Tone tone="warning">{waiting.length} sipariş</Tone>}>
          Fatura bekleyenler
        </PanelTitle>
        {waiting.length === 0 ? (
          <div className="px-5 pb-5">
            <EmptyState
              title="Bekleyen fatura yok"
              text="Yeni bir ödeme geldiğinde burada görünür."
            />
          </div>
        ) : (
          <ul className="divide-y">
            {waiting.map((order) => (
              <OrderRow
                key={order.id}
                order={order}
                onInvoice={() => {
                  setInvoiced(order.id, true);
                  toast.success(`${order.company} faturası işaretlendi`, {
                    action: { label: "Geri al", onClick: () => setInvoiced(order.id, false) },
                  });
                }}
              />
            ))}
          </ul>
        )}
      </Panel>
      <Panel className="mt-6">
        <PanelTitle>Faturası kesilenler</PanelTitle>
        <ul className="divide-y">
          {done.map((order) => (
            <OrderRow key={order.id} order={order} />
          ))}
        </ul>
      </Panel>
    </>
  );
}
