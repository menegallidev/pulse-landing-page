"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { MockupApp } from "@/components/mockup-app";
import { buttonVariants } from "@/components/ui/button";
import { heroMetrics } from "@/lib/content";

export function Hero() {
  return (
    <section className="section-spacing pb-10 pt-10 md:pb-16 md:pt-16" aria-label="Hero">
      <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="space-y-6"
        >
          <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            SaaS de gestão de hábitos e foco
          </span>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
              Foco no que importa, todos os dias.
            </h1>
            <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
              Pulse organiza suas metas, blocos de foco e rotinas com relatórios simples e um
              sistema de check-ins sem fricção.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="#final-cta" className={buttonVariants({ size: "lg" })}>
              Começar grátis
            </Link>
            <Link href="/demo" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Ver demo
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground md:text-sm">
            {heroMetrics.map((metric) => (
              <span
                key={metric}
                className="rounded-full border border-border bg-white px-3 py-1 font-medium"
              >
                {metric}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: "easeOut", delay: 0.05 }}
        >
          <MockupApp />
        </motion.div>
      </div>
    </section>
  );
}
