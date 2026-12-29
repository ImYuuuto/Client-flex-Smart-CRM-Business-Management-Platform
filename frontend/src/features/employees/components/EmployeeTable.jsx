import authStore from "../../auth/store/authStore";
import { Pencil, KeyRound, UserCheck, UserX } from "lucide-react";

const EmployeeTable = ({
  employees = [],
  onEdit,
  onToggleStatus,
  onResetPassword,
  submitting = false,
}) => {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  return (
    <div
      className="overflow-x-auto rounded-xl border
      border-slate-200 bg-white"
    >
      <table className="w-full text-left text-sm">
        <thead
          className="border-b border-slate-200
          bg-slate-50 text-slate-600"
        >
          <tr>
            <th className="px-5 py-4">Employee</th>
            <th className="px-5 py-4">Phone</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {employees.length === 0 ? (
            <tr>
              <td colSpan={4} className="py-10 text-center text-slate-500">
                No employees found.
              </td>
            </tr>
          ) : (
            employees.map((employee) => {
              const isActive = employee.is_active === 1;

              return (
                <tr key={employee.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-900">
                      {employee.name}
                    </p>

                    <p className="text-xs text-slate-500">{employee.email}</p>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {employee.phone || "—"}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1
                        text-xs font-medium ${
                          isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                    >
                      {isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        title="Edit employee"
                        aria-label="Edit employee"
                        disabled={readOnly || submitting}
                        onClick={() => onEdit(employee)}
                        className="rounded-lg p-2 text-sky-600
                          hover:bg-sky-100 disabled:opacity-50"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        title="Reset password"
                        aria-label="Reset password"
                        disabled={readOnly || submitting}
                        onClick={() => onResetPassword(employee)}
                        className="rounded-lg p-2 text-slate-600
                          hover:bg-slate-100 disabled:opacity-50"
                      >
                        <KeyRound size={17} />
                      </button>

                      <button
                        type="button"
                        title={isActive ? "Deactivate" : "Activate"}
                        aria-label={isActive ? "Deactivate" : "Activate"}
                        disabled={readOnly || submitting}
                        onClick={() => onToggleStatus(employee)}
                        className={`rounded-lg p-2
                          disabled:opacity-50 ${
                            isActive
                              ? "text-red-600 hover:bg-red-100"
                              : "text-green-600 hover:bg-green-100"
                          }`}
                      >
                        {isActive ? (
                          <UserX size={17} />
                        ) : (
                          <UserCheck size={17} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
