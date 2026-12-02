import { useState } from "react";
import type { SubmitEvent } from "react";
import {
  UserRound,
  CalendarClock,
  AlertTriangle,
  LoaderCircle,
} from "lucide-react";

import { Modal } from "../ui/Modal";
import { useCreateAbsence } from "../../hooks/useKotovaDemo";

import { formatTime, formatDate } from "../../lib/date";

import { getApiErrorMessage } from "../../lib/apiError";

import type { Employee, Shift } from "../../types/api";

type AbsenceModalProps = {
  employee: Employee;
  date: string;
  shifts: Shift[];
  onClose: () => void;
  onSuccess: (releasedShiftCount: number) => void;
};

export const AbsenceModal = ({
  employee,
  date,
  shifts,
  onClose,
  onSuccess,
}: AbsenceModalProps) => {
  const [startTime, setStartTime] = useState(
    employee.workingDayStart.slice(0, 5),
  );

  const [endTime, setEndTime] = useState(employee.workingDayEnd.slice(0, 5));

  const createAbsence = useCreateAbsence();

  const isValid = startTime !== "" && endTime !== "" && startTime < endTime;

  const affectedShifts = isValid
    ? shifts.filter(
        (shift) =>
          shift.employeeId === employee.id &&
          formatTime(shift.startAt) < endTime &&
          formatTime(shift.endAt) > startTime,
      )
    : [];

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isValid || createAbsence.isPending) {
      return;
    }

    createAbsence.mutate(
      {
        employeeId: employee.id,
        date,
        startTime,
        endTime,
      },
      {
        onSuccess: (data) => {
          onSuccess(data.releasedShifts.length);
        },
      },
    );
  };

  return (
    <Modal
      title="Merkitse poissaolo"
      onClose={onClose}
      isPending={createAbsence.isPending}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Employee information */}

        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
            <UserRound size={22} />
          </div>

          <div>
            <p className="font-semibold text-slate-800">{employee.name}</p>

            <p className="mt-1 text-xs text-slate-500 first-letter:uppercase">
              {formatDate(date)}
            </p>
          </div>
        </div>

        {/* Absence time */}

        <div>
          <p className="mb-3 text-sm font-medium text-slate-700">
            Poissaolon ajankohta
          </p>

          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1.5">
              <span className="text-xs font-medium text-slate-500">Alkaa</span>

              <input
                type="time"
                required
                value={startTime}
                disabled={createAbsence.isPending}
                onChange={(event) => setStartTime(event.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-xs font-medium text-slate-500">
                Päättyy
              </span>

              <input
                type="time"
                required
                value={endTime}
                disabled={createAbsence.isPending}
                onChange={(event) => setEndTime(event.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </label>
          </div>

          {!isValid && (
            <p className="mt-2 text-xs text-red-600">
              Päättymisajan on oltava alkamisajan jälkeen.
            </p>
          )}
        </div>

        {/* Affected shifts preview */}

        {isValid && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-700">
                Vapautuvat vuorot
              </h3>

              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                {affectedShifts.length} kpl
              </span>
            </div>

            {affectedShifts.length > 0 ? (
              <>
                <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                  {affectedShifts.map((shift) => (
                    <div key={shift.id} className="flex items-center gap-3 p-3">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                        <CalendarClock size={18} />
                      </div>

                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-800">
                          {shift.customer.name}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {formatTime(shift.startAt)}
                          {"–"}
                          {formatTime(shift.endAt)}
                          {" · "}
                          {shift.customer.district}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs leading-relaxed text-amber-800">
                  <AlertTriangle size={17} className="shrink-0" />

                  <p>
                    Nämä vuorot vapautuvat ja tarvitsevat uuden työntekijän.
                  </p>
                </div>
              </>
            ) : (
              <div className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
                Poissaolo ei vaikuta varattuihin vuoroihin.
              </div>
            )}
          </div>
        )}

        {/* API error */}

        {createAbsence.isError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {getApiErrorMessage(createAbsence.error)}
          </div>
        )}

        {/* Actions */}

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            disabled={createAbsence.isPending}
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
          >
            Peruuta
          </button>

          <button
            type="submit"
            disabled={!isValid || createAbsence.isPending}
            className="flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-700 disabled:opacity-50"
          >
            {createAbsence.isPending && (
              <LoaderCircle size={16} className="animate-spin" />
            )}

            {createAbsence.isPending ? "Tallennetaan..." : "Vahvista poissaolo"}
          </button>
        </div>
      </form>
    </Modal>
  );
};
