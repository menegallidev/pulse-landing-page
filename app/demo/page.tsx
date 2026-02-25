import type { Metadata } from "next";
import Link from "next/link";

import { DemoApp } from "@/components/demo-app";
import { buttonVariants } from "@/components/ui/button";
import { demoPageCopy } from "@/lib/content";

export const metadata: Metadata = {
  title: "Demo",
  description:
    "Mini app fictício do Pulse com sidebar, lista de hábitos, calendário simplificado e barra de progresso.",
};

export default function DemoPage() {
  return (
    <main className="section-spacing">
      <div className="container-shell space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Pulse</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight md:text-4xl">{demoPageCopy.title}</h1>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
              {demoPageCopy.subtitle}
            </p>
          </div>
          <Link href="/" className={buttonVariants({ variant: "outline" })}>
            Voltar para landing
          </Link>
        </div>

        <DemoApp />
      </div>
    </main>
  );
}
