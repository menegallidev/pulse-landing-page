"use client";

import { Check } from "lucide-react";

import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { benefits, progressSeries } from "@/lib/content";

export function Benefits() {
  return (
    <section className="section-spacing pt-8 md:pt-12" aria-labelledby="beneficios-title">
      <div className="container-shell grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <FadeIn>
          <SectionHeading
            badge="Benefícios"
            titleId="beneficios-title"
            title="Mais consistência, menos esforço mental"
            description="Uma estrutura simples que ajuda estudantes e profissionais a manter o ritmo sem sobrecarga de ferramentas."
          />
          <ul className="mt-6 space-y-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-sm text-muted-foreground md:text-base">
                <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </FadeIn>

        <FadeIn delay={0.08}>
          <Card className="border-border/80 bg-white/95 p-5 md:p-6">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm font-medium text-foreground">Progresso de consistência</p>
              <span className="text-xs text-muted-foreground">Últimas 5 semanas</span>
            </div>

            <div className="space-y-4">
              {progressSeries.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-medium text-foreground">{item.value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary">
                    <div
                      className="h-2 rounded-full bg-primary transition-all duration-500"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
