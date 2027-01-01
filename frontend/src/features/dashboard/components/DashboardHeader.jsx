import { RefreshCw } from "lucide-react";
import DashboardPeriodFilter from "./DashboardPeriodFilter";

const DashboardHeader = ({ name, company, period, onPeriodChange, onRefresh, loading }) => (
  <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div className="min-w-0">
      <p className="wrap-break-words text-sm font-medium text-sky-700">{company || "Dashboard"}</p>
      <h1 className="wrap-break-words text-2xl font-bold text-slate-900">Welcome, {name}</h1>
    </div>
    <div className="flex flex-wrap gap-2">
      <DashboardPeriodFilter period={period} onChange={onPeriodChange} />
      <button type="button" onClick={onRefresh} disabled={loading}
        className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50">
        <RefreshCw size={16} /> Refresh
      </button>
    </div>
  </header>
);

export default DashboardHeader;
