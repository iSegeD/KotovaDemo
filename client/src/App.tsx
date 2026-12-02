import { useState } from "react";
import { AlertCircle, Info, LoaderCircle, CheckCircle2, X } from "lucide-react";

import { Header } from "./components/Header";
import { DateNavigation } from "./components/dashboard/DateNavigation";
import { SummaryCards } from "./components/dashboard/SummaryCards";
import { ShiftTable } from "./components/dashboard/ShiftTable";
import { EmployeeList } from "./components/dashboard/EmployeeList";

import { AbsenceModal } from "./components/absences/AbsenceModal";
import { AssignmentModal } from "./components/shifts/AssignmentModal";

import { useDashboard, useResetDemo } from "./hooks/useKotovaDemo";

import { getToday } from "./lib/date";
import { getApiErrorMessage } from "./lib/apiError";

import type { Employee, Shift } from "./types/api";

export const App = () => {
  const [date, setDate] = useState(getToday);

  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null,
  );

  const [selectedShift, setSelectedShift] = useState<Shift | null>(null);

  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const dashboard = useDashboard(date);
  const resetDemo = useResetDemo();

  const handleReset = () => {
    const confirmed = window.confirm(
      "Palautetaanko alkuperäiset demotiedot? Kaikki tehdyt muutokset poistetaan.",
    );

    if (!confirmed) {
      return;
    }

    resetDemo.mutate(undefined, {
      onSuccess: (data) => {
        setDate(data.date);
        setSelectedEmployee(null);
        setSelectedShift(null);
        setSuccessMessage("Demotiedot palautettu.");
      },
    });
  };

  const handleAbsenceSuccess = (releasedShiftCount: number) => {
    setSelectedEmployee(null);

    setSuccessMessage(
      `Poissaolo tallennettu. Vapautettuja vuoroja: ${releasedShiftCount}.`,
    );
  };

  const handleAssignmentSuccess = (employeeName: string) => {
    setSelectedShift(null);

    setSuccessMessage(`${employeeName} on nimetty vuoroon.`);
  };

  const handleDateChange = (newDate: string) => {
    setDate(newDate);
    setSelectedEmployee(null);
    setSelectedShift(null);
    setSuccessMessage(null);
  };

  const handleOpenAbsence = (employee: Employee) => {
    setSuccessMessage(null);
    setSelectedEmployee(employee);
  };

  const handleOpenAssignment = (shift: Shift) => {
    setSuccessMessage(null);
    setSelectedShift(shift);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header onReset={handleReset} isResetting={resetDemo.isPending} />

      <main className="mx-auto max-w-360 space-y-6 px-5 py-7 lg:px-8">
        <DateNavigation date={date} onDateChange={handleDateChange} />

        <div className="flex items-start gap-3 rounded-xl border border-brand-200 bg-brand-50 p-4">
          <Info size={20} className="mt-0.5 shrink-0 text-brand-600" />

          <div>
            <p className="mt-1 text-sm leading-relaxed text-brand-700">
              KotovaDemo auttaa hallitsemaan päivittäisiä siivousvuoroja,
              työntekijöiden poissaoloja ja sijaisten löytämistä. Kaikki demon
              tiedot ovat kuvitteellisia.
            </p>
          </div>
        </div>

        {successMessage && (
          <div
            role="status"
            className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
          >
            <CheckCircle2 size={20} className="shrink-0 text-emerald-600" />

            <p className="flex-1">{successMessage}</p>

            <button
              type="button"
              aria-label="Sulje ilmoitus"
              onClick={() => setSuccessMessage(null)}
              className="rounded-md p-1 text-emerald-600 transition hover:bg-emerald-100"
            >
              <X size={17} />
            </button>
          </div>
        )}

        {resetDemo.isError && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {getApiErrorMessage(resetDemo.error)}
          </div>
        )}

        {dashboard.isPending && (
          <div className="flex flex-col items-center justify-center gap-3 py-24 text-slate-500">
            <LoaderCircle size={28} className="animate-spin text-brand-600" />

            <p className="text-sm">Ladataan tietoja...</p>
          </div>
        )}

        {dashboard.isError && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-5"
          >
            <AlertCircle size={22} className="shrink-0 text-red-600" />

            <div className="flex-1">
              <p className="font-medium text-red-800">
                Tietojen lataaminen epäonnistui
              </p>

              <p className="mt-1 text-sm text-red-600">
                {getApiErrorMessage(dashboard.error)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => void dashboard.refetch()}
              disabled={dashboard.isFetching}
              className="rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-medium text-red-700 disabled:opacity-50"
            >
              Yritä uudelleen
            </button>
          </div>
        )}

        {dashboard.data && (
          <>
            <SummaryCards summary={dashboard.data.summary} />

            <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
              <ShiftTable
                shifts={dashboard.data.shifts}
                employees={dashboard.data.employees}
                onAssignShift={handleOpenAssignment}
              />

              <EmployeeList
                employees={dashboard.data.employees}
                absences={dashboard.data.absences}
                onCreateAbsence={handleOpenAbsence}
              />
            </div>
          </>
        )}

        <footer className="border-t border-slate-200 py-5 text-center text-xs text-slate-400">
          KotovaDemo · Siivousvuorojen hallinta · Demoympäristö
        </footer>
      </main>

      {selectedEmployee && dashboard.data && (
        <AbsenceModal
          key={selectedEmployee.id}
          employee={selectedEmployee}
          date={date}
          shifts={dashboard.data.shifts}
          onClose={() => setSelectedEmployee(null)}
          onSuccess={handleAbsenceSuccess}
        />
      )}

      {selectedShift && (
        <AssignmentModal
          key={selectedShift.id}
          shift={selectedShift}
          onClose={() => setSelectedShift(null)}
          onSuccess={handleAssignmentSuccess}
        />
      )}
    </div>
  );
};
