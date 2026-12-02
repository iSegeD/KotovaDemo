import { useState } from "react";

import {
  Users,
  Clock,
  UserRound,
  CalendarDays,
  UserRoundMinus,
  RotateCcw,
} from "lucide-react";

import { CancelAbsenceModal } from "../absences/CancelAbsenceModal";

import type { Employee, Absence } from "../../types/api";

import { formatTime, formatDuration } from "../../lib/date";

type EmployeeListProps = {
  employees: Employee[];
  absences: Absence[];
  onCreateAbsence: (employee: Employee) => void;
};

type SelectedAbsence = {
  absence: Absence;
  employeeName: string;
};

export const EmployeeList = ({
  employees,
  absences,
  onCreateAbsence,
}: EmployeeListProps) => {
  const [selectedAbsence, setSelectedAbsence] =
    useState<SelectedAbsence | null>(null);

  return (
    <>
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h3 className="font-semibold text-slate-900">Työntekijät</h3>

            <p className="mt-1 text-xs text-slate-500">Työajat ja poissaolot</p>
          </div>

          <Users size={20} className="text-slate-400" />
        </div>

        {employees.length === 0 ? (
          <p className="p-6 text-center text-sm text-slate-500">
            Ei työntekijöitä.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {employees.map((employee) => {
              const employeeAbsences = absences.filter(
                (absence) => absence.employeeId === employee.id,
              );

              const hasAbsence = employeeAbsences.length > 0;

              return (
                <div key={employee.id} className="p-5">
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex size-10 shrink-0 items-center justify-center rounded-full ${
                        hasAbsence
                          ? "bg-rose-50 text-rose-500"
                          : "bg-brand-50 text-brand-600"
                      }`}
                    >
                      <UserRound size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-800">
                          {employee.name}
                        </p>

                        {!employee.active ? (
                          <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-500">
                            Ei aktiivinen
                          </span>
                        ) : hasAbsence ? (
                          <span className="rounded-full bg-rose-50 px-2 py-1 text-xs font-medium text-rose-600">
                            Poissaolo
                          </span>
                        ) : (
                          <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
                            Ei poissaoloja
                          </span>
                        )}
                      </div>

                      <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                        <Clock size={13} />

                        {employee.workingDayStart.slice(0, 5)}
                        {"–"}
                        {employee.workingDayEnd.slice(0, 5)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 rounded-lg bg-slate-50 p-3">
                    <div>
                      <p className="flex items-center gap-1 text-xs text-slate-500">
                        <CalendarDays size={12} />
                        Vuorot
                      </p>

                      <p className="mt-1 text-sm font-semibold text-slate-800">
                        {employee.assignedShiftCount}
                      </p>
                    </div>

                    <div className="border-l border-slate-200 pl-3">
                      <p className="text-xs text-slate-500">Siivousaika</p>

                      <p className="mt-1 text-sm font-semibold text-slate-800">
                        {formatDuration(employee.scheduledMinutes)}
                      </p>
                    </div>
                  </div>

                  {hasAbsence && (
                    <div className="mt-3 space-y-2">
                      {employeeAbsences.map((absence) => (
                        <div
                          key={absence.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-rose-50 p-2.5"
                        >
                          <p className="text-xs font-medium text-rose-700">
                            Poissa: {formatTime(absence.startAt)}
                            {"–"}
                            {formatTime(absence.endAt)}
                          </p>

                          <button
                            type="button"
                            onClick={() =>
                              setSelectedAbsence({
                                absence,
                                employeeName: employee.name,
                              })
                            }
                            className="flex items-center gap-1 rounded-md border border-rose-200 bg-white px-2 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-100"
                          >
                            <RotateCcw size={12} />
                            Peruuta
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {employee.active && (
                    <button
                      type="button"
                      onClick={() => onCreateAbsence(employee)}
                      className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
                    >
                      <UserRoundMinus size={15} />
                      Merkitse poissaolo
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {selectedAbsence && (
        <CancelAbsenceModal
          key={selectedAbsence.absence.id}
          absence={selectedAbsence.absence}
          employeeName={selectedAbsence.employeeName}
          onClose={() => setSelectedAbsence(null)}
        />
      )}
    </>
  );
};
