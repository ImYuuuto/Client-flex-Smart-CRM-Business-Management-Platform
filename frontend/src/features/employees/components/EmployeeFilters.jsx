import { Search } from "lucide-react";

const EmployeeFilters = ({ filters, onChange }) => {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="relative min-w-60 flex-1">
        <Search
          size={18}
          className="absolute left-3 top-1/2
            -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          name="search"
          placeholder="Search employees..."
          value={filters.search}
          onChange={onChange}
          className="w-full rounded-lg border border-slate-200
            bg-white py-2.5 pl-10 pr-4 outline-none
            focus:border-sky-500"
        />
      </div>

      <select
        name="status"
        value={filters.status}
        onChange={onChange}
        className="rounded-lg border border-slate-200
          bg-white px-4 py-2.5 text-slate-700
          outline-none focus:border-sky-500"
      >
        <option value="">All statuses</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
    </div>
  );
};

export default EmployeeFilters;
