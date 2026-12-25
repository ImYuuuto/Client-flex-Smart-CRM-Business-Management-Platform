import { Search } from "lucide-react";

const CustomerFilters = ({
  filters,
  onChange,
  employees = [],
  isAdmin = false,
}) => {
  const inputClass =
    "w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-sky-500";

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4">
      <div
        className={`grid grid-cols-1 gap-4 ${
          isAdmin ? "md:grid-cols-3" : "md:grid-cols-2"
        }`}
      >
        {/* Search */}
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            name="search"
            value={filters.search}
            onChange={onChange}
            placeholder="Search customers..."
            className={`${inputClass} pl-10`}
          />
        </div>

        {/* Status filter */}
        <select
          name="status"
          value={filters.status}
          onChange={onChange}
          className={inputClass}
        >
          <option value="">All statuses</option>
          <option value="lead">Lead</option>
          <option value="prospect">Prospect</option>
          <option value="customer">Customer</option>
          <option value="inactive">Inactive</option>
        </select>

        {/* Assignee filter — Admin only */}
        {isAdmin && (
          <select
            name="assigned_to"
            value={filters.assigned_to}
            onChange={onChange}
            className={inputClass}
          >
            <option value="">All assignees</option>
            <option value="unassigned">Unassigned</option>

            {employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.name}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
};

export default CustomerFilters;
