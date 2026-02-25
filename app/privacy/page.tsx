import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Privacidade",
  description: "Política de privacidade fictícia do produto Pulse.",
};

export default function PrivacyPage() {
  return (
    <main className="section-spacing">
      <div className="container-shell max-w-4xl space-y-8">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Política de Privacidade</h1>
          <Link href="/" className={buttonVariants({ variant: "outline", size: "sm" })}>
            Voltar
          </Link>
        </div>

        <Card className="space-y-8 border-border/80 bg-white p-6 md:p-8">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold">1. Introdução</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Esta política descreve como o Pulse coleta, usa e protege informações em caráter
              fictício para fins de demonstração de portfólio.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">2. Dados coletados</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Podemos coletar dados fornecidos diretamente, como email cadastrado na lista,
              preferências de uso e informações básicas de dispositivo.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">3. Uso das informações</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              As informações são usadas para melhorar experiência, enviar comunicações sobre o
              produto e gerar métricas agregadas de uso.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">4. Compartilhamento</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              O Pulse não comercializa dados pessoais. Compartilhamentos podem ocorrer apenas com
              fornecedores essenciais de infraestrutura.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">5. Segurança</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Aplicamos práticas de segurança, como criptografia em trânsito e controles de acesso,
              para mitigar riscos de acesso não autorizado.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">6. Direitos do usuário</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Usuários podem solicitar atualização, exportação ou exclusão de dados pelos canais de
              contato oficiais.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold">7. Alterações desta política</h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Esta política pode ser atualizada periodicamente. Recomendamos revisão recorrente.
            </p>
          </section>
        </Card>
      </div>
    </main>
  );
}
