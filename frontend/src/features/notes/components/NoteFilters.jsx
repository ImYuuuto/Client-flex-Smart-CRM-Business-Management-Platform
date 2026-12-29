import { Search, X } from "lucide-react";

export default function NoteFilters({ filters, onChange, customers }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
      <div className="relative min-w-0 flex-1 basis-48">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input type="search" aria-label="Search notes" placeholder="Search notes..."
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-sky-500" />
      </div>
      <select aria-label="Filter by customer" value={filters.customer_id}
        onChange={(e) => onChange({ ...filters, customer_id: e.target.value })}
        className="max-w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-sky-500">
        <option value="">All Customers</option>
        {customers.map((customer) => (
          <option key={customer.id} value={customer.id}>{customer.first_name} {customer.last_name}</option>
        ))}
      </select>
      <button type="button" onClick={() => onChange({ search: "", customer_id: "" })}
        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-slate-100">
        <X size={16} /> Reset
      </button>
    </div>
  );
}
