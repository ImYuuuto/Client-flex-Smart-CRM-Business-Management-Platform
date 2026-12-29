import { Search, X } from "lucide-react";
import { ACTIVITY_TYPES } from "../constants/activityTypes";
import { initialActivityFilters } from "../utils/activityList";

const inputClass = "w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-sky-500";

export default function ActivityFilters({ filters, onChange, customers, authors, isAdmin }) {
  const change = (field, value) => onChange({ ...filters, [field]: value });
  const invalidRange = filters.startDate && filters.endDate && filters.startDate > filters.endDate;

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-0 flex-1 basis-52">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="search" aria-label="Search activities" placeholder="Search activities..." value={filters.search}
            onChange={(e) => change("search", e.target.value)} className={`${inputClass} pl-10`} />
        </div>
        <button type="button" onClick={() => onChange(initialActivityFilters)}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-slate-100">
          <X size={16} /> Reset filters
        </button>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <label className="space-y-1 text-xs font-medium text-slate-600">
          Type
          <select value={filters.type} onChange={(e) => change("type", e.target.value)} className={inputClass}>
            <option value="">All types</option>
            {ACTIVITY_TYPES.map((type) => <option key={type.value} value={type.value}>{type.singular}</option>)}
          </select>
        </label>
        <label className="space-y-1 text-xs font-medium text-slate-600">
          Customer
          <select value={filters.customer_id} onChange={(e) => change("customer_id", e.target.value)} className={inputClass}>
            <option value="">All customers</option>
            {customers.map((customer) => <option key={customer.id} value={customer.id}>{customer.first_name} {customer.last_name}</option>)}
          </select>
        </label>
        {isAdmin && (
          <label className="space-y-1 text-xs font-medium text-slate-600">
            Author
            <select value={filters.user_id} onChange={(e) => change("user_id", e.target.value)} className={inputClass}>
              <option value="">All authors</option>
              {authors.map((author) => <option key={author.id} value={author.id}>{author.name}</option>)}
            </select>
          </label>
        )}
        <label className="space-y-1 text-xs font-medium text-slate-600">
          From
          <input type="date" value={filters.startDate} max={filters.endDate || undefined}
            onChange={(e) => change("startDate", e.target.value)} className={inputClass} />
        </label>
        <label className="space-y-1 text-xs font-medium text-slate-600">
          To
          <input type="date" value={filters.endDate} min={filters.startDate || undefined}
            onChange={(e) => change("endDate", e.target.value)} className={inputClass} />
        </label>
      </div>
      {invalidRange && <p role="alert" className="text-xs text-red-600">The end date must be on or after the start date.</p>}
    </div>
  );
}
