import authStore from "../../auth/store/authStore";
import { Pencil, Trash2, CheckCircle2 } from "lucide-react";

const TaskTable = ({
  tasks,
  onEdit,
  onDelete,
  onComplete,
  isAdmin = false,
  optionsReady = false,
  submitting = false,
}) => {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  const priorityColors = {
    low: "bg-slate-100 text-slate-600",
    medium: "bg-amber-100 text-amber-700",
    high: "bg-red-100 text-red-700",
  };

  const statusColors = {
    pending: "bg-amber-100 text-amber-700",
    completed: "bg-green-100 text-green-700",
  };

  const headers = [
    "Task",
    "Assigned To",
    "Priority",
    "Status",
    "Due Date",
    "Actions",
  ];

  return (
    <table className="w-full whitespace-nowrap text-left text-sm">
      <thead className="border-b border-stone-200 bg-slate-50">
        <tr>
          {headers.map((header) => (
            <th key={header} className="px-5 py-3 font-medium text-slate-500">
              {header}
            </th>
          ))}
        </tr>
      </thead>

      <tbody className="divide-y divide-stone-200">
        {tasks.length === 0 && (
          <tr>
            <td colSpan={6} className="px-5 py-12 text-center text-slate-500">
              No tasks found.
            </td>
          </tr>
        )}

        {tasks.map((task) => (
          <tr key={task.id} className="transition hover:bg-slate-50">
            {/* Task */}
            <td className="px-5 py-4">
              <p className="font-semibold text-slate-900">{task.title}</p>
              <p className="mt-1 text-xs text-slate-500">
                {task.customer_name || (task.customer_id ? "Restricted customer" : "No customer")}
              </p>
            </td>

            {/* Assigned employee */}
            <td className="px-5 py-4 text-slate-700">{task.assigned_name}</td>

            {/* Priority */}
            <td className="px-5 py-4">
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${priorityColors[task.priority]}`}
              >
                {task.priority}
              </span>
            </td>

            {/* Status */}
            <td className="px-5 py-4">
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusColors[task.status]}`}
              >
                {task.status}
              </span>
            </td>

            {/* Due date */}
            <td className="px-5 py-4 text-slate-600">
              {task.due_date?.slice(0, 10) || "No deadline"}
            </td>

            {/* Actions */}
            <td className="px-5 py-4">
              <div className="flex items-center gap-2">
                {task.status === "pending" && (
                  <button
                    onClick={() => onComplete(task.id)}
                    disabled={readOnly || submitting}
                    title="Complete task"
                    className="rounded-md p-2 text-green-600 hover:bg-green-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <CheckCircle2 size={17} />
                  </button>
                )}

                {isAdmin && (
                  <>
                    <button
                      onClick={() => onEdit(task)}
                      disabled={readOnly || !optionsReady || submitting}
                      title="Edit task"
                      className="rounded-md p-2 text-sky-600 hover:bg-sky-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => onDelete(task.id)}
                      disabled={readOnly || submitting}
                      title="Delete task"
                      className="rounded-md p-2 text-red-600 hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Trash2 size={17} />
                    </button>
                  </>
                )}

                {!isAdmin && task.status === "completed" && (
                  <span className="text-xs text-slate-400">—</span>
                )}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TaskTable;
