import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos de uso fictícios do produto Pulse.",
};

export default function TermsPage() {
  return (
    <main className="section-spacing">
      <div className="container-shell max-w-4xl space-y-8">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Termos de Uso</h1>
          <Link href="/" className={buttonVariants({ variant: "outline", size: "sm" })}>
            Voltar
          </Link>
        </div>

        <Card className="space-y-8 border-border/80 bg-white p-6 md:p-8">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">1. Aceitação</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Ao acessar o Pulse, você concorda com estes termos fictícios, criados para fins de
              demonstração de produto e portfólio.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">2. Conta e acesso</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              O usuário é responsável por manter a confidencialidade das credenciais e pelo uso da
              conta em conformidade com a legislação aplicável.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">3. Conduta de uso</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              É proibido utilizar a plataforma para atividades ilícitas, tentativa de exploração de
              falhas ou qualquer ação que comprometa segurança e disponibilidade.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">4. Propriedade intelectual</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Marcas, identidade visual, interface e conteúdos do Pulse são protegidos e não podem
              ser reproduzidos sem autorização prévia.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">5. Limitação de responsabilidade</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              O serviço é fornecido como apresentado para demonstração. Não há garantias de
              disponibilidade contínua ou adequação para fins específicos.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">6. Planos e cancelamento</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Valores e funcionalidades dos planos podem ser ajustados mediante comunicação prévia,
              preservando direitos do período contratado em andamento.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">7. Alterações dos termos</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              O Pulse pode revisar estes termos para refletir melhorias do serviço e exigências
              legais, informando alterações relevantes.
            </p>
          </section>
        </Card>
      </div>
    </main>
  );
}
