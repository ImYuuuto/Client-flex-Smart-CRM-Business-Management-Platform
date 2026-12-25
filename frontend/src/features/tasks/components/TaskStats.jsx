import {
  ClipboardList,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

const TaskStats = ({ stats }) => {
  const cards = [
    {
      label: "Total Tasks",
      value: stats.total,
      icon: ClipboardList,
      color: "text-sky-600 bg-sky-100",
    },
    {
      label: "Pending",
      value: stats.pending,
      icon: Clock,
      color: "text-amber-600 bg-amber-100",
    },
    {
      label: "Completed",
      value: stats.completed,
      icon: CheckCircle,
      color: "text-green-600 bg-green-100",
    },
    {
      label: "Overdue",
      value: stats.overdue,
      icon: AlertCircle,
      color: "text-red-600 bg-red-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              {label}
            </p>

            <div className={`rounded-lg p-2.5 ${color}`}>
              <Icon size={20} />
            </div>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {value}
          </h2>
        </div>
      ))}
    </div>
  );
};

export default TaskStats;