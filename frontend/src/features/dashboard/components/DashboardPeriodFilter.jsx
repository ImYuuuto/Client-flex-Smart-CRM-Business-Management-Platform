import { PERIOD_LABELS } from "../utils/dashboardFormat";

const DashboardPeriodFilter = ({ period, onChange }) => (
  <select aria-label="Dashboard period" value={period} onChange={(event) => onChange(event.target.value)}
    className="min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700">
    {Object.entries(PERIOD_LABELS).map(([value, label]) => (
      <option key={value} value={value}>{label}</option>
    ))}
  </select>
);

export default DashboardPeriodFilter;
