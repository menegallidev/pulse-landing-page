"use client";

import { motion } from "framer-motion";

import { logoNames } from "@/lib/content";

export function Logos() {
  return (
    <section className="pb-14 pt-6 md:pb-20" aria-label="Empresas que usam Pulse">
      <div className="container-shell">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Equipes e profissionais em crescimento
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {logoNames.map((name, index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className="flex h-12 items-center justify-center rounded-xl border border-border bg-white text-center text-sm font-medium text-muted-foreground grayscale"
            >
              {name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
