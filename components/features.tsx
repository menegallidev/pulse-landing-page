"use client";

import {
  BarChart3,
  CalendarClock,
  Clock3,
  ShieldCheck,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";

import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { features } from "@/lib/content";

const iconMap: Record<string, LucideIcon> = {
  target: Target,
  clock: Clock3,
  calendar: CalendarClock,
  "bar-chart": BarChart3,
  sparkles: Sparkles,
  shield: ShieldCheck,
};

export function Features() {
  return (
    <section id="features" className="section-spacing" aria-labelledby="features-title">
      <div className="container-shell space-y-10">
        <FadeIn>
          <SectionHeading
            badge="Features"
            titleId="features-title"
            title="Uma rotina de foco com clareza de produto"
            description="Tudo o que você precisa para transformar metas em consistência diária, com uma experiência leve e direta."
          />
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <FadeIn key={feature.title} delay={index * 0.05}>
                <Card className="h-full border-border/80 bg-white/95 transition-all duration-200 hover:-translate-y-1 hover:border-primary/25">
                  <CardHeader className="pb-3">
                    <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <CardTitle className="text-base">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
