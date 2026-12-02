import { useState } from "react";
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  Clock,
  LoaderCircle,
  MapPin,
  Star,
  UserRound,
  Users,
} from "lucide-react";

import { Modal } from "../ui/Modal";

import { useShiftCandidates, useAssignShift } from "../../hooks/useKotovaDemo";

import { formatTime, formatDuration } from "../../lib/date";

import {
  getApiErrorMessage,
  candidateReasonMessages,
} from "../../lib/apiError";

import type { Shift } from "../../types/api";

type AssignmentModalProps = {
  shift: Shift;
  onClose: () => void;
  onSuccess: (employeeName: string) => void;
};

export const AssignmentModal = ({
  shift,
  onClose,
  onSuccess,
}: AssignmentModalProps) => {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(
    null,
  );

  const candidatesQuery = useShiftCandidates(shift.id);
  const assignment = useAssignShift();

  const candidates = candidatesQuery.data?.candidates ?? [];

  const recommendedEmployeeId =
    candidatesQuery.data?.recommendedEmployeeId ?? null;

  const availableCandidates = candidates.filter(
    (candidate) => candidate.available,
  );

  const unavailableCandidates = candidates.filter(
    (candidate) => !candidate.available,
  );

  const effectiveEmployeeId = selectedEmployeeId ?? recommendedEmployeeId;

  const selectedCandidate = availableCandidates.find(
    (candidate) => candidate.id === effectiveEmployeeId,
  );

  const canAssign =
    selectedCandidate !== undefined &&
    !candidatesQuery.isFetching &&
    !candidatesQuery.isError &&
    !assignment.isPending;

  const handleAssign = () => {
    if (!selectedCandidate || !canAssign) {
      return;
    }

    assignment.mutate(
      {
        shiftId: shift.id,
        input: {
          employeeId: selectedCandidate.id,
          expectedEmployeeId: shift.employeeId,
        },
      },
      {
        onSuccess: () => {
          onSuccess(selectedCandidate.name);
        },
      },
    );
  };

  return (
    <Modal
      title="Etsi sijainen"
      onClose={onClose}
      isPending={assignment.isPending}
    >
      <div className="space-y-5">
        {/* Shift information */}

        <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
            <CalendarClock size={23} />
          </div>

          <div>
            <p className="font-semibold text-slate-800">
              {shift.customer.name}
            </p>

            <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
              <Clock size={13} />

              {formatTime(shift.startAt)}
              {"–"}
              {formatTime(shift.endAt)}
            </p>

            <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin size={13} />
              {shift.customer.district}, {shift.customer.city}
            </p>
          </div>

          <span className="ml-auto rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
            Avoin
          </span>
        </div>

        {/* Loading */}

        {candidatesQuery.isPending && (
          <div className="flex flex-col items-center gap-3 py-8 text-slate-500">
            <LoaderCircle size={26} className="animate-spin text-brand-600" />

            <p className="text-sm">Etsitään vapaita työntekijöitä...</p>
          </div>
        )}

        {/* Loading error */}

        {candidatesQuery.isError && (
          <div
            role="alert"
            className="space-y-3 rounded-lg border border-red-200 bg-red-50 p-4"
          >
            <p className="text-sm text-red-700">
              {getApiErrorMessage(candidatesQuery.error)}
            </p>

            <button
              type="button"
              disabled={candidatesQuery.isFetching}
              onClick={() => void candidatesQuery.refetch()}
              className="rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-medium text-red-700 disabled:opacity-50"
            >
              Yritä uudelleen
            </button>
          </div>
        )}

        {candidatesQuery.isSuccess && (
          <>
            {/* Available candidates */}

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-800">
                  Vapaat työntekijät
                </h3>

                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  {availableCandidates.length} kpl
                </span>
              </div>

              {availableCandidates.length === 0 ? (
                <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <AlertCircle size={20} className="shrink-0 text-amber-600" />

                  <div>
                    <p className="text-sm font-semibold text-amber-800">
                      Vapaita työntekijöitä ei löytynyt
                    </p>

                    <p className="mt-1 text-xs leading-relaxed text-amber-700">
                      Vuoro jää avoimeksi. Voit tarkistaa työntekijöiden
                      saatavuuden myöhemmin.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-xs leading-relaxed text-slate-500">
                    Suositus perustuu työntekijän saatavuuteen ja päivän
                    suunniteltuun työmäärään.
                  </p>

                  <div
                    role="radiogroup"
                    aria-label="Valitse työntekijä"
                    className="space-y-2"
                  >
                    {availableCandidates.map((candidate) => {
                      const isSelected = candidate.id === effectiveEmployeeId;

                      const isRecommended =
                        candidate.id === recommendedEmployeeId;

                      return (
                        <label
                          key={candidate.id}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                            isSelected
                              ? "border-brand-500 bg-brand-50"
                              : "border-slate-200 bg-white hover:bg-slate-50"
                          }`}
                        >
                          <input
                            type="radio"
                            name="replacementEmployee"
                            value={candidate.id}
                            checked={isSelected}
                            disabled={assignment.isPending}
                            onChange={() => setSelectedEmployeeId(candidate.id)}
                            className="mt-1 accent-brand-600"
                          />

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-sm font-semibold text-slate-800">
                                {candidate.name}
                              </p>

                              {isRecommended && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-2 py-1 text-xs font-medium text-brand-700">
                                  <Star size={12} />
                                  Suositeltu
                                </span>
                              )}
                            </div>

                            <p className="mt-2 text-xs text-slate-500">
                              Työaika: {candidate.workingDayStart.slice(0, 5)}
                              {"–"}
                              {candidate.workingDayEnd.slice(0, 5)}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                              Vuoroja: {candidate.assignedShiftCount}
                              {" · "}
                              Siivousaika:{" "}
                              {formatDuration(candidate.scheduledMinutes)}
                            </p>
                          </div>

                          {isSelected && (
                            <CheckCircle2
                              size={19}
                              className="shrink-0 text-brand-600"
                            />
                          )}
                        </label>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Unavailable candidates */}

            {unavailableCandidates.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-700">
                    Ei käytettävissä
                  </h3>

                  <span className="text-xs text-slate-400">
                    {unavailableCandidates.length} kpl
                  </span>
                </div>

                <div className="divide-y divide-slate-200 rounded-xl bg-slate-50">
                  {unavailableCandidates.map((candidate) => (
                    <div
                      key={candidate.id}
                      className="flex items-start gap-3 p-3"
                    >
                      <UserRound
                        size={18}
                        className="mt-0.5 shrink-0 text-slate-400"
                      />

                      <div>
                        <p className="text-sm font-medium text-slate-600">
                          {candidate.name}
                        </p>

                        <p className="mt-1 text-xs leading-relaxed text-slate-500">
                          {candidateReasonMessages[candidate.reason]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {candidates.length === 0 && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Users size={15} />
                Ei työntekijöitä.
              </div>
            )}
          </>
        )}

        {/* Assignment error */}

        {assignment.isError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {getApiErrorMessage(assignment.error)}
          </div>
        )}

        {/* Actions */}

        <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            disabled={assignment.isPending}
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
          >
            Sulje
          </button>

          <button
            type="button"
            onClick={handleAssign}
            disabled={!canAssign}
            className="flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-700 disabled:opacity-50"
          >
            {assignment.isPending && (
              <LoaderCircle size={16} className="animate-spin" />
            )}

            {assignment.isPending ? "Tallennetaan..." : "Vahvista työntekijä"}
          </button>
        </div>
      </div>
    </Modal>
  );
};
