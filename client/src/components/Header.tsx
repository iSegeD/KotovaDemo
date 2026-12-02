import { CalendarDays, RotateCcw } from "lucide-react";

type HeaderProps = {
  onReset: () => void;
  isResetting: boolean;
};

export const Header = ({ onReset, isResetting }: HeaderProps) => {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-360 flex-wrap items-center justify-between gap-4 px-5 py-5 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-brand-600 text-white">
            <CalendarDays size={24} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight">KotovaDemo</h1>

            <p className="text-xs text-slate-500">Siivousvuorojen hallinta</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden rounded-full bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700 sm:inline-flex">
            Demoympäristö
          </span>

          <button
            type="button"
            onClick={onReset}
            disabled={isResetting}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RotateCcw
              size={16}
              className={isResetting ? "animate-spin" : ""}
            />

            {isResetting ? "Palautetaan..." : "Palauta demo"}
          </button>
        </div>
      </div>
    </header>
  );
};
