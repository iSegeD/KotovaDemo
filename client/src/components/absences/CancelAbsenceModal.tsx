import { UserRound, Info, LoaderCircle } from "lucide-react";

import { Modal } from "../ui/Modal";

import { useCancelAbsence } from "../../hooks/useKotovaDemo";
import { formatTime } from "../../lib/date";
import { getApiErrorMessage } from "../../lib/apiError";

import type { Absence } from "../../types/api";

type CancelAbsenceModalProps = {
  absence: Absence;
  employeeName: string;
  onClose: () => void;
};

export const CancelAbsenceModal = ({
  absence,
  employeeName,
  onClose,
}: CancelAbsenceModalProps) => {
  const cancelAbsence = useCancelAbsence();

  const handleCancelAbsence = () => {
    if (cancelAbsence.isPending) {
      return;
    }

    cancelAbsence.mutate(absence.id, {
      onSuccess: onClose,
    });
  };

  return (
    <Modal
      title="Peruuta poissaolo"
      onClose={onClose}
      isPending={cancelAbsence.isPending}
    >
      <div className="space-y-5">
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
            <UserRound size={22} />
          </div>

          <div>
            <p className="font-semibold text-slate-800">{employeeName}</p>

            <p className="mt-1 text-sm text-slate-500">
              Poissa: {formatTime(absence.startAt)}
              {"–"}
              {formatTime(absence.endAt)}
            </p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-600">
          Haluatko varmasti peruuttaa tämän poissaolon?
        </p>

        <div className="flex items-start gap-3 rounded-lg bg-brand-50 p-4 text-sm leading-relaxed text-brand-800">
          <Info size={18} className="mt-0.5 shrink-0" />

          <p>
            Työntekijälle voidaan jälleen jakaa vuoroja kyseiselle ajankohdalle.
            Aiemmin vapautettuja vuoroja ei palauteta automaattisesti.
          </p>
        </div>

        {cancelAbsence.isError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {getApiErrorMessage(cancelAbsence.error)}
          </div>
        )}

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            disabled={cancelAbsence.isPending}
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
          >
            Takaisin
          </button>

          <button
            type="button"
            onClick={handleCancelAbsence}
            disabled={cancelAbsence.isPending}
            className="flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-700 disabled:opacity-50"
          >
            {cancelAbsence.isPending && (
              <LoaderCircle size={16} className="animate-spin" />
            )}

            {cancelAbsence.isPending ? "Peruutetaan..." : "Peruuta poissaolo"}
          </button>
        </div>
      </div>
    </Modal>
  );
};
