import { useState } from "react";
import {
  CalendarDays,
  CalendarCheck,
  Clock,
  MapPin,
  UserRound,
  UserRoundPlus,
} from "lucide-react";

import type { Shift, Employee } from "../../types/api";

import { formatTime } from "../../lib/date";

type ShiftFilter = "all" | "assigned" | "unassigned";

type ShiftTableProps = {
  shifts: Shift[];
  employees: Employee[];
  onAssignShift: (shift: Shift) => void;
};

const filters: {
  value: ShiftFilter;
  label: string;
}[] = [
  { value: "all", label: "Kaikki" },
  { value: "assigned", label: "Varatut" },
  { value: "unassigned", label: "Avoimet" },
];

export const ShiftTable = ({
  shifts,
  employees,
  onAssignShift,
}: ShiftTableProps) => {
  const [filter, setFilter] = useState<ShiftFilter>("all");

  const filteredShifts = shifts.filter((shift) => {
    if (filter === "assigned") {
      return shift.employeeId !== null;
    }

    if (filter === "unassigned") {
      return shift.employeeId === null;
    }

    return true;
  });

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
        <div>
          <h3 className="font-semibold text-slate-900">Siivousvuorot</h3>

          <p className="mt-1 text-xs text-slate-500">
            {shifts.length} vuoroa valittuna päivänä
          </p>
        </div>

        <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={filter === item.value}
              onClick={() => setFilter(item.value)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                filter === item.value
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {filteredShifts.length === 0 ? (
        <div className="flex flex-col items-center px-6 py-16 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <CalendarDays size={24} />
          </div>

          <p className="mt-4 font-medium text-slate-700">Ei siivousvuoroja</p>

          <p className="mt-1 text-sm text-slate-400">
            Valitulla päivällä tai suodattimella ei ole vuoroja.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-175 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-medium text-slate-500">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Kellonaika
                </th>

                <th scope="col" className="px-4 py-3">
                  Asiakas
                </th>

                <th scope="col" className="px-4 py-3">
                  Työntekijä
                </th>

                <th scope="col" className="px-4 py-3">
                  Tila
                </th>

                <th scope="col" className="px-4 py-3 text-right">
                  Toiminnot
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredShifts.map((shift) => {
                const employee = employees.find(
                  (item) => item.id === shift.employeeId,
                );

                const isAssigned = shift.employeeId !== null;

                return (
                  <tr
                    key={shift.id}
                    className={`transition hover:bg-slate-50 ${
                      !isAssigned ? "bg-amber-50/40" : ""
                    }`}
                  >
                    <td className="whitespace-nowrap px-4 py-4">
                      <div className="flex items-center gap-2 font-medium tabular-nums text-slate-700">
                        <Clock size={14} className="text-slate-400" />

                        {formatTime(shift.startAt)}
                        {"–"}
                        {formatTime(shift.endAt)}
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <p className="font-medium text-slate-800">
                        {shift.customer.name}
                      </p>

                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                        <MapPin size={12} className="shrink-0" />
                        {shift.customer.district}, {shift.customer.city}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-4 py-4">
                      <div className="flex items-center gap-2 text-slate-600">
                        <UserRound size={15} className="text-slate-400" />

                        {employee?.name ?? "Ei työntekijää"}
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-4 py-4">
                      {isAssigned ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                          <CalendarCheck size={13} />
                          Varattu
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
                          <Clock size={13} />
                          Avoin
                        </span>
                      )}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-right">
                      {!isAssigned ? (
                        <button
                          type="button"
                          onClick={() => onAssignShift(shift)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-brand-200 bg-white px-3 py-2 text-xs font-medium text-brand-700 transition hover:border-brand-500 hover:bg-brand-50"
                        >
                          <UserRoundPlus size={14} />
                          Etsi sijainen
                        </button>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
