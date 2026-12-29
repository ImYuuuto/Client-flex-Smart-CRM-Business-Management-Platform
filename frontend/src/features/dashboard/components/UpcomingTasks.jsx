import { Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";

const UpcomingTasks = ({ tasks }) => (
  <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="font-semibold text-slate-900">Upcoming tasks</h2>
      <Link
        to="/tasks"
        className="text-sm font-medium text-sky-700 hover:underline"
      >
        View all
      </Link>
    </div>
    {!tasks.length ? (
      <p className="mt-5 text-sm text-slate-500">No upcoming tasks.</p>
    ) : (
      <ul className="mt-2 divide-y divide-slate-100">
        {tasks.map((task) => (
          <li key={task.id} className="flex items-start gap-3 py-3">
            <CalendarDays size={19} className="mt-1 shrink-0 text-sky-600" />
            <div className="min-w-0 flex-1">
              <p className="wrap-break-wordtext-sm font-medium text-slate-900">
                {task.title}
              </p>
              {task.customer_name && (
                <Link
                  to={`/customers/${task.customer_id}`}
                  className="wrap-break-words text-xs text-sky-700 hover:underline"
                >
                  {task.customer_name}
                </Link>
              )}
              <p className="text-xs text-slate-500">
                {task.due_date} ·{" "}
                <span className="capitalize">{task.priority}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    )}
  </section>
);

export default UpcomingTasks;
