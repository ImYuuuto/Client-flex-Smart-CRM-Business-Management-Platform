import { Search, X } from "lucide-react";
import { DEAL_STAGES } from "../constants/dealStages";

const selectClass =
  "rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-sky-500";

export default function DealFilters({
  filters,
  onChange,
  employees = [],
  isAdmin = false,
}) {
  const handleChange = (field, value) => {
    onChange({
      ...filters,
      [field]: value,
    });
  };

  const resetFilters = () => {
    onChange({
      search: "",
      stage: "",
      assigned_to: "",
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
      {/* Search */}
      <div className="relative min-w-52 flex-1">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          aria-label="Search deals"
          placeholder="Search deals..."
          value={filters.search}
          onChange={(e) => handleChange("search", e.target.value)}
          className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-sky-500"
        />
      </div>

      {/* Stage filter */}
      <select
        aria-label="Filter by stage"
        value={filters.stage}
        onChange={(e) => handleChange("stage", e.target.value)}
        className={selectClass}
      >
        <option value="">All Stages</option>

        {DEAL_STAGES.map((stage) => (
          <option key={stage.value} value={stage.value}>
            {stage.label}
          </option>
        ))}
      </select>

      {/* Assignee filter */}
      {isAdmin && (
        <select
          aria-label="Filter by assignee"
          value={filters.assigned_to}
          onChange={(e) => handleChange("assigned_to", e.target.value)}
          className={selectClass}
        >
          <option value="">All Assignees</option>

          {employees.map((employee) => (
            <option key={employee.id} value={employee.id}>
              {employee.name}
            </option>
          ))}
        </select>
      )}

      {/* Reset filters */}
      <button
        type="button"
        onClick={resetFilters}
        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-500 transition hover:bg-slate-100"
      >
        <X size={16} />
        Reset
      </button>
    </div>
  );
}
