import { ChevronLeft, ChevronRight } from "lucide-react";

import { changeDate, formatDate, getToday } from "../../lib/date";

type DateNavigationProps = {
  date: string;
  onDateChange: (date: string) => void;
};

export const DateNavigation = ({ date, onDateChange }: DateNavigationProps) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Päivän työvuorot
        </h2>

        <p className="mt-1 text-sm text-slate-500 first-letter:uppercase">
          {formatDate(date)}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onDateChange(getToday())}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
        >
          Tänään
        </button>

        <div className="flex items-center rounded-lg border border-slate-200 bg-white">
          <button
            type="button"
            aria-label="Edellinen päivä"
            onClick={() => onDateChange(changeDate(date, -1))}
            className="rounded-l-lg p-2.5 text-slate-500 hover:bg-slate-100"
          >
            <ChevronLeft size={18} />
          </button>

          <input
            type="date"
            aria-label="Valitse päivämäärä"
            value={date}
            onChange={(event) => {
              if (event.target.value) {
                onDateChange(event.target.value);
              }
            }}
            className="min-w-0 border-x border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-inset focus:ring-brand-500"
          />

          <button
            type="button"
            aria-label="Seuraava päivä"
            onClick={() => onDateChange(changeDate(date, 1))}
            className="rounded-r-lg p-2.5 text-slate-500 hover:bg-slate-100"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
