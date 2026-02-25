import { CheckCircle2, Circle, Clock3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const habits = [
  { name: "Planejar dia", done: true },
  { name: "2 blocos de foco", done: true },
  { name: "Leitura 30 min", done: false },
  { name: "Revisão semanal", done: false },
];

const week = ["S", "T", "Q", "Q", "S", "S", "D"];

export function MockupApp() {
  return (
    <Card className="overflow-hidden border-border/80 bg-white/95 p-4 shadow-soft md:p-5">
      <div className="rounded-2xl border border-border/70 bg-background/60 p-4">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-muted-foreground">Hoje</p>
            <p className="text-sm font-semibold">Quinta-feira, 26</p>
          </div>
          <Badge variant="secondary" className="gap-1.5">
            <Clock3 className="h-3.5 w-3.5" />
            03:12h foco
          </Badge>
        </div>

        <div className="grid gap-3 md:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-xl border border-border bg-white p-3">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">Hábitos do dia</p>
              <p className="text-xs text-primary">50% concluído</p>
            </div>
            <ul className="space-y-2.5">
              {habits.map((habit) => (
                <li key={habit.name} className="flex items-center justify-between text-sm">
                  <span className="text-foreground">{habit.name}</span>
                  {habit.done ? (
                    <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                  ) : (
                    <Circle className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl border border-border bg-white p-3">
              <p className="text-xs font-medium text-muted-foreground">Sequência atual</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">12 dias</p>
            </div>
            <div className="rounded-xl border border-border bg-white p-3">
              <p className="mb-2 text-xs font-medium text-muted-foreground">Semana</p>
              <div className="grid grid-cols-7 gap-1.5">
                {week.map((day, index) => (
                  <div
                    key={`${day}-${index}`}
                    className="flex h-7 items-center justify-center rounded-md border border-border text-[11px] text-muted-foreground"
                  >
                    {day}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-4" />

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Progresso semanal</span>
            <span className="font-medium text-foreground">79%</span>
          </div>
          <div className="h-2 rounded-full bg-secondary">
            <div className="h-2 w-[79%] rounded-full bg-primary transition-all duration-500" />
          </div>
        </div>
      </div>
    </Card>
  );
}
