"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { pricingComparison, pricingPlans } from "@/lib/content";
import { cn } from "@/lib/utils";

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

function formatPrice(value: number) {
  return currency.format(value);
}

export function Pricing() {
  const [isYearly, setIsYearly] = useState(true);

  const averageSavings = useMemo(() => {
    const total = pricingPlans.reduce((acc, plan) => {
      const save = (1 - plan.yearlyPrice / plan.monthlyPrice) * 100;
      return acc + save;
    }, 0);

    return Math.round(total / pricingPlans.length);
  }, []);

  return (
    <section id="precos" className="section-spacing" aria-labelledby="precos-title">
      <div className="container-shell space-y-10">
        <FadeIn>
          <SectionHeading
            badge="Preços"
            titleId="precos-title"
            title="Planos simples para cada fase"
            description="Escolha o plano ideal para sua rotina. Sem contrato longo e com 7 dias de teste grátis."
          />
        </FadeIn>

        <FadeIn className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-white/90 p-4 md:p-5">
          <div>
            <p className="text-sm font-medium text-foreground">Escolha o ciclo de cobrança</p>
            <p className="text-xs text-muted-foreground">No plano anual você paga menos por mês.</p>
          </div>

          <div className="flex items-center gap-3">
            <span className={cn("text-sm", !isYearly ? "font-medium text-foreground" : "text-muted-foreground")}>
              Mensal
            </span>
            <Switch
              checked={isYearly}
              onCheckedChange={setIsYearly}
              aria-label="Alternar para plano anual"
            />
            <span className={cn("text-sm", isYearly ? "font-medium text-foreground" : "text-muted-foreground")}>
              Anual
            </span>
            <Badge variant="secondary">economize {averageSavings}%</Badge>
          </div>
        </FadeIn>

        <div className="grid gap-4 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => {
            const discount = Math.round((1 - plan.yearlyPrice / plan.monthlyPrice) * 100);
            const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;

            return (
              <FadeIn key={plan.name} delay={index * 0.06}>
                <Card
                  className={cn(
                    "relative h-full border-border/80 bg-white/95 p-6",
                    plan.featured && "border-primary/35 ring-1 ring-primary/25",
                  )}
                >
                  {plan.featured ? (
                    <Badge className="absolute -top-3 left-6">Mais popular</Badge>
                  ) : null}

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight">{plan.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-end gap-1">
                        <span className="text-4xl font-semibold tracking-tight text-foreground">
                          {formatPrice(price)}
                        </span>
                        <span className="pb-1 text-sm text-muted-foreground">/mês</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {plan.billingNote}
                        {isYearly ? ` • ${discount}% de desconto no anual` : ""}
                      </p>
                    </div>

                    <Link
                      href="#final-cta"
                      className={buttonVariants({
                        variant: plan.featured ? "default" : "outline",
                        className: "w-full",
                      })}
                    >
                      {plan.cta}
                    </Link>

                    <Separator />

                    <ul className="space-y-2">
                      {plan.features.map((feature) => (
                        <li key={feature} className="text-sm text-muted-foreground">
                          • {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn>
          <Card className="overflow-hidden border-border/80 bg-white/90">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-secondary/70 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Comparativo</th>
                    <th className="px-4 py-3">Starter</th>
                    <th className="px-4 py-3">Pro</th>
                    <th className="px-4 py-3">Team</th>
                  </tr>
                </thead>
                <tbody>
                  {pricingComparison.map((row) => (
                    <tr key={row.feature} className="border-t border-border/80">
                      <td className="px-4 py-3 font-medium text-foreground">{row.feature}</td>
                      <td className="px-4 py-3 text-muted-foreground">{row.starter}</td>
                      <td className="px-4 py-3 text-muted-foreground">{row.pro}</td>
                      <td className="px-4 py-3 text-muted-foreground">{row.team}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
