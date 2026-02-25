import { CalendarDays, CheckCircle2, Clock3, LayoutGrid, ListChecks, Target } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const menu = [
  { label: "Visão geral", icon: LayoutGrid, active: true },
  { label: "Hábitos", icon: ListChecks },
  { label: "Foco", icon: Clock3 },
  { label: "Metas", icon: Target },
  { label: "Calendário", icon: CalendarDays },
];

const habits = [
  { name: "Ler 20 páginas", done: true, streak: "8 dias" },
  { name: "Estudar inglês", done: true, streak: "12 dias" },
  { name: "Treino curto", done: false, streak: "3 dias" },
  { name: "Revisar tarefas", done: false, streak: "5 dias" },
];

const calendarDays = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "20",
  "21",
  "22",
  "23",
  "24",
  "25",
  "26",
  "27",
  "28",
  "29",
  "30",
];

export function DemoApp() {
  return (
    <div className="rounded-3xl border border-border bg-white p-3 shadow-soft md:p-4">
      <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
        <aside className="rounded-2xl border border-border bg-secondary/50 p-3">
          <p className="px-2 pb-3 pt-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">Pulse Demo</p>
          <nav className="space-y-1" aria-label="Menu demo">
            {menu.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                    item.active
                      ? "bg-white text-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-white/80"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <Card className="border-border/80 bg-white p-4">
              <p className="text-xs text-muted-foreground">Foco hoje</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">2h 45m</p>
            </Card>
            <Card className="border-border/80 bg-white p-4">
              <p className="text-xs text-muted-foreground">Hábitos concluídos</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">2/4</p>
            </Card>
            <Card className="border-border/80 bg-white p-4">
              <p className="text-xs text-muted-foreground">Sequência</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">12 dias</p>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
            <Card className="border-border/80 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold">Lista de hábitos</h3>
                <Badge variant="secondary">Hoje</Badge>
              </div>
              <ul className="space-y-2.5">
                {habits.map((habit) => (
                  <li key={habit.name} className="flex items-center justify-between rounded-lg border border-border p-2.5">
                    <div>
                      <p className="text-sm font-medium text-foreground">{habit.name}</p>
                      <p className="text-xs text-muted-foreground">Sequência: {habit.streak}</p>
                    </div>
                    {habit.done ? (
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                    ) : (
                      <span className="h-4 w-4 rounded-full border border-border" />
                    )}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="border-border/80 bg-white p-4">
              <h3 className="mb-3 text-sm font-semibold">Calendário simplificado</h3>
              <div className="grid grid-cols-7 gap-1.5 text-center text-[11px]">
                {calendarDays.map((day) => (
                  <span
                    key={day}
                    className={`rounded-md border py-1.5 ${
                      Number(day) % 4 === 0
                        ? "border-primary/30 bg-primary/10 text-primary"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    {day}
                  </span>
                ))}
              </div>
            </Card>
          </div>

          <Card className="border-border/80 bg-white p-4">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Barra de progresso semanal</span>
              <span className="font-medium text-foreground">74%</span>
            </div>
            <div className="h-2.5 rounded-full bg-secondary">
              <div className="h-2.5 w-[74%] rounded-full bg-primary" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
