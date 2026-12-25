import { Search } from "lucide-react";

const TaskFilters = ({
  filters,
  onChange,
  employees = [],
  isAdmin = false,
}) => {
  const inputClass =
    "rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-sky-400";

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Search */}
      <div className="relative min-w-[220px] flex-1">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          name="search"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={onChange}
          className={`${inputClass} w-full pl-10`}
        />
      </div>

      {/* Status filter */}
      <select
        name="status"
        value={filters.status}
        onChange={onChange}
        className={inputClass}
      >
        <option value="">All Statuses</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
        <option value="overdue">Overdue</option>
      </select>

      {/* Priority filter */}
      <select
        name="priority"
        value={filters.priority}
        onChange={onChange}
        className={inputClass}
      >
        <option value="">All Priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      {/* Employee filter */}
      {isAdmin && (
        <select
          name="assigned_to"
          value={filters.assigned_to}
          onChange={onChange}
          className={inputClass}
        >
          <option value="">All Assignees</option>

          {employees.map((employee) => (
            <option key={employee.id} value={employee.id}>
              {employee.name}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

export default TaskFilters;
