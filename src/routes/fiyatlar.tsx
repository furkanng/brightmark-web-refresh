import { Link, createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { z } from "zod";

import { FilterChips } from "@/components/panel-ui";
import { SiteShell } from "@/components/site-shell";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { TRIAL_DAYS, VAT_RATE, formatTry, usePlatform } from "@/lib/platform-store";
import { siteHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/fiyatlar")({
  validateSearch: z.object({ donem: z.string().optional() }),
  head: () =>
    siteHead(
      "Fiyatlar · Nova PDKS",
      "Çalışan sayınıza göre sabit aylık paketler. 14 gün ücretsiz deneme, kart bilgisi gerekmez.",
    ),
  component: PricingPage,
});

const included = [
  "Sınırsız QR okutma",
  "Puantaj ve raporlar",
  "Vardiya planı",
  "iPhone ve Android uygulaması",
];

const faq = [
  {
    q: "Deneme için kart bilgisi gerekiyor mu?",
    a: `Hayır. ${TRIAL_DAYS} gün boyunca kart bilgisi vermeden tüm özellikleri kullanırsınız.`,
  },
  {
    q: "Deneme bitince kayıtlarım kaybolur mu?",
    a: "Hayır. Çalışanlarınızın okutmaları kaydedilmeye devam eder. Yönetim ekranları yalnızca görüntülenebilir olur; ödeme yaptığınızda her şey kaldığı yerden sürer.",
  },
  {
    q: "Paketimi sonradan değiştirebilir miyim?",
    a: "Evet. Yükseltme hemen geçerli olur ve kalan süreniz hesabınıza sayılır. Düşürme, içinde bulunduğunuz dönemin sonunda geçerli olur.",
  },
  {
    q: "Ek özellikler ayrıca mı ücretlendiriliyor?",
    a: "Bazı eklentiler paketinize dahildir, bazıları ayrıca açılır. Panelinizdeki Eklentiler sayfasında her birinin fiyatını görürsünüz.",
  },
];

function PricingPage() {
  const { plans } = usePlatform();
  const { donem } = Route.useSearch();
  const navigate = Route.useNavigate();
  const yearly = donem === "yillik";

  return (
    <SiteShell>
      <section className="bg-hero-wash">
        <div className="mx-auto w-full max-w-6xl px-4 pt-16 pb-8 text-center sm:px-6">
          <h1 className="text-4xl font-semibold text-foreground sm:text-5xl">
            Çalışan sayınıza göre sabit fiyat
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Her pakette {TRIAL_DAYS} gün ücretsiz deneme. Yıllık ödemede iki ay bizden.
          </p>
          <div className="mt-6 flex justify-center">
            <FilterChips
              label="Ödeme dönemi"
              options={[
                { value: "aylik", label: "Aylık" },
                { value: "yillik", label: "Yıllık" },
              ]}
              value={yearly ? "yillik" : "aylik"}
              onChange={(value) =>
                void navigate({
                  to: ".",
                  search: (prev) => ({ ...prev, donem: value === "yillik" ? "yillik" : undefined }),
                  replace: true,
                  resetScroll: false,
                })
              }
            />
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 pb-6 sm:px-6 md:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => (
          <div
            key={plan.key}
            className={cn(
              "flex flex-col rounded-2xl border bg-card p-6 shadow-soft",
              plan.featured && "border-primary ring-2 ring-primary/20",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xl font-semibold text-foreground">{plan.name}</h2>
              {plan.featured ? (
                <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
                  En çok seçilen
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>
            <p className="mt-5 font-display text-4xl font-semibold text-foreground">
              {formatTry(yearly ? plan.yearly : plan.monthly)}
              <span className="font-sans text-base font-normal text-muted-foreground">
                {yearly ? " / yıl" : " / ay"}
              </span>
            </p>
            <p className="mt-1 text-sm font-medium text-primary">
              {plan.employeeLimit} çalışana kadar
            </p>
            <Button asChild className="mt-5" variant={plan.featured ? "default" : "outline"}>
              <Link to="/giris" search={{ mod: "kayit" }}>
                Ücretsiz deneyin
              </Link>
            </Button>
          </div>
        ))}
      </section>
      <p className="px-4 text-center text-sm text-muted-foreground">
        Fiyatlara KDV (%{VAT_RATE}) dahil değildir.
      </p>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border bg-card p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-foreground">Her pakette</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {included.map((item) => (
              <li key={item} className="flex gap-2 text-foreground">
                <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl px-4 pb-20 sm:px-6">
        <h2 className="text-3xl font-semibold text-foreground">Sık sorulanlar</h2>
        <Accordion type="single" collapsible className="mt-4">
          {faq.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger className="text-left text-base font-semibold">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </SiteShell>
  );
}
