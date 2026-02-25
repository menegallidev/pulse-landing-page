"use client";

import { Quote } from "lucide-react";

import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  const featured = testimonials.find((item) => item.featured);
  const regular = testimonials.filter((item) => !item.featured);

  return (
    <section id="depoimentos" className="section-spacing" aria-labelledby="depoimentos-title">
      <div className="container-shell space-y-10">
        <FadeIn>
          <SectionHeading
            badge="Depoimentos"
            titleId="depoimentos-title"
            title="Quem usa Pulse mantém o ritmo"
            description="Resultados reais de pessoas que precisavam de consistência sem complicação."
          />
        </FadeIn>

        {featured ? (
          <FadeIn>
            <Card className="border-border/80 bg-white p-6 md:p-8">
              <div className="mb-5 flex items-center justify-between gap-3">
                <Badge className="w-fit">Destaque</Badge>
                <Quote className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <blockquote className="max-w-4xl text-xl font-medium tracking-tight text-foreground md:text-2xl">
                “{featured.quote}”
              </blockquote>
              <p className="mt-5 text-sm text-muted-foreground">
                {featured.name} • {featured.role}, {featured.company}
              </p>
            </Card>
          </FadeIn>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {regular.map((testimonial, index) => (
            <FadeIn key={testimonial.name} delay={index * 0.05}>
              <Card className="h-full border-border/80 bg-white/95 p-5">
                <p className="text-sm text-muted-foreground">“{testimonial.quote}”</p>
                <div className="mt-4">
                  <p className="text-sm font-medium text-foreground">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role} • {testimonial.company}
                  </p>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
