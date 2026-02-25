"use client";

import { CheckCircle2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { FadeIn } from "@/components/fade-in";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ctaPanelCopy } from "@/lib/content";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FinalCTA() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  function showMessage(content: string) {
    setMessage(content);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setMessage("");
    }, 4000);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!emailRegex.test(email)) {
      showMessage("Digite um email valido para entrar na lista.");
      return;
    }

    setEmail("");
    showMessage("Pronto! Você está na lista.");
  }

  return (
    <section id="final-cta" className="section-spacing pt-10 md:pt-14" aria-labelledby="cta-title">
      <div className="container-shell">
        <FadeIn>
          <div className="rounded-3xl border border-border bg-gradient-to-br from-primary/[0.12] via-white to-secondary p-6 md:p-10">
            <div className="mx-auto max-w-3xl space-y-5 text-center">
              <h2 id="cta-title" className="text-3xl font-semibold tracking-tight md:text-4xl">
                {ctaPanelCopy.title}
              </h2>
              <p className="text-sm text-muted-foreground md:text-base">{ctaPanelCopy.description}</p>

              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-2 flex w-full max-w-xl flex-col gap-3 sm:flex-row"
              >
                <Input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="voce@exemplo.com"
                  autoComplete="email"
                  required
                  aria-label="Seu email"
                  className="h-11 bg-white"
                />
                <Button type="submit" className="h-11 px-6">
                  Entrar na lista
                </Button>
              </form>

              <div aria-live="polite" className="flex min-h-6 items-center justify-center">
                {message ? (
                  <p className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white px-3 py-1 text-xs font-medium text-primary">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {message}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
