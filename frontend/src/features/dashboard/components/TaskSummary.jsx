import { Link } from "react-router-dom";

const TaskSummary = ({ tasks }) => (
  <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="font-semibold text-slate-900">Task summary</h2>
      <Link to="/tasks" className="text-sm font-medium text-sky-700 hover:underline">View tasks</Link>
    </div>
    <div className="mt-5 space-y-3">
      <div className="flex justify-between text-sm text-slate-600">
        <span>Completion rate</span><strong className="text-slate-900">{tasks.completionRate}%</strong>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-sky-500" style={{ width: tasks.completionRate + "%" }} />
      </div>
      <dl className="grid grid-cols-2 gap-4 pt-2 text-sm">
        {Object.entries({ Total: tasks.total, Completed: tasks.completed, Pending: tasks.pending, Overdue: tasks.overdue }).map(([name, value]) => (
          <div key={name}><dt className="text-slate-500">{name}</dt><dd className="font-semibold text-slate-900">{value}</dd></div>
        ))}
      </dl>
    </div>
  </section>
);

export default TaskSummary;
