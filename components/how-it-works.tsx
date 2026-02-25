"use client";

import { CheckCircle2 } from "lucide-react";

import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { steps } from "@/lib/content";
import { cn } from "@/lib/utils";

export function HowItWorks() {
  return (
    <section id="como-funciona" className="section-spacing" aria-labelledby="como-funciona-title">
      <div className="container-shell space-y-10">
        <FadeIn>
          <SectionHeading
            badge="Como funciona"
            titleId="como-funciona-title"
            title="Três passos para manter consistência"
            description="Pulse reduz o atrito entre planejar e executar. Menos complexidade, mais ação diária."
          />
        </FadeIn>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <FadeIn key={step.title} delay={index * 0.06}>
              <Card
                className={cn(
                  "grid gap-4 border-border/80 bg-white/95 p-5 md:grid-cols-2 md:items-center md:p-6",
                  index % 2 === 1 && "md:[&>div:first-child]:order-2",
                )}
              >
                <div className="space-y-3">
                  <Badge variant="secondary" className="w-fit">
                    Passo {index + 1}
                  </Badge>
                  <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="text-sm text-muted-foreground md:text-base">{step.description}</p>
                </div>

                <div className="rounded-2xl border border-primary/15 bg-primary/5 p-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-primary" aria-hidden="true">
                      <CheckCircle2 className="h-[18px] w-[18px]" />
                    </span>
                    <p className="text-sm font-medium text-foreground">{step.highlight}</p>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <div className="h-2 rounded-full bg-primary/20" />
                    <div className="h-2 rounded-full bg-primary/30" />
                    <div className="h-2 rounded-full bg-primary/50" />
                  </div>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
