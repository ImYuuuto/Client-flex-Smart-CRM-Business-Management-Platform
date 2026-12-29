import { Link } from "react-router-dom";

const EmployeeSummary = ({ employees }) => (
  <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="font-semibold text-slate-900">Employees</h2>
      <Link to="/employees" className="text-sm font-medium text-sky-700 hover:underline">Manage</Link>
    </div>
    <dl className="mt-5 grid grid-cols-3 gap-3 text-sm">
      {Object.entries({ Total: employees.total, Active: employees.active, Inactive: employees.inactive }).map(([name, value]) => (
        <div key={name}><dt className="text-slate-500">{name}</dt><dd className="mt-1 text-xl font-semibold text-slate-900">{value}</dd></div>
      ))}
    </dl>
  </section>
);

export default EmployeeSummary;
