import {
  CalendarDays,
  CalendarCheck,
  CalendarClock,
  UserRoundX,
} from "lucide-react";

import type { DashboardSummary } from "../../types/api";

type SummaryCardsProps = {
  summary: DashboardSummary;
};

export const SummaryCards = ({ summary }: SummaryCardsProps) => {
  const cards = [
    {
      title: "Siivousvuorot",
      value: summary.totalShifts,
      description: "Vuoroja yhteensä",
      icon: CalendarDays,
      color: "bg-slate-100 text-slate-600",
    },
    {
      title: "Varatut vuorot",
      value: summary.assignedShifts,
      description: "Työntekijä vahvistettu",
      icon: CalendarCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Avoimet vuorot",
      value: summary.unassignedShifts,
      description: "Odottaa työntekijää",
      icon: CalendarClock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Poissaolot",
      value: summary.absentEmployees,
      description: "Poissaolevia työntekijöitä",
      icon: UserRoundX,
      color: "bg-rose-50 text-rose-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-5">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-medium text-slate-500">
                {card.title}
              </h3>

              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${card.color}`}
              >
                <Icon size={20} />
              </div>
            </div>

            <p className="mt-3 text-3xl font-bold tracking-tight tabular-nums text-slate-900">
              {card.value}
            </p>

            <p className="mt-1 text-xs text-slate-400">{card.description}</p>
          </div>
        );
      })}
    </div>
  );
};
