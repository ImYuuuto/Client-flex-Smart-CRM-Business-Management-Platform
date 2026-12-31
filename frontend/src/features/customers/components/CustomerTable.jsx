import authStore from "../../auth/store/authStore";
import { Eye, Pencil, Trash2, Users } from "lucide-react";

const CustomerTable = ({
  customers = [],
  onView,
  onEdit,
  onDelete,
  isAdmin = false,
  optionsReady = true,
  submitting = false,
}) => {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  const statusStyles = {
    lead: "bg-sky-100 text-sky-700",
    prospect: "bg-amber-100 text-amber-700",
    customer: "bg-green-100 text-green-700",
    inactive: "bg-slate-100 text-slate-600",
  };

  if (customers.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
        <Users size={40} className="mx-auto text-slate-400 mb-3" />

        <h3 className="font-semibold text-slate-700">No customers found</h3>

        <p className="text-sm text-slate-500 mt-1">
          Try changing your filters or adding a new customer.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
      <table className="w-full text-sm text-left whitespace-nowrap">
        <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
          <tr>
            <th className="px-5 py-4 font-medium">Customer</th>
            <th className="px-5 py-4 font-medium">Company</th>
            <th className="px-5 py-4 font-medium">Phone</th>
            <th className="px-5 py-4 font-medium">Status</th>
            <th className="px-5 py-4 font-medium">Assigned to</th>
            <th className="px-5 py-4 font-medium">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {customers.map((customer) => (
            <tr key={customer.id} className="hover:bg-slate-50">
              {/* Customer */}
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-semibold uppercase">
                    {customer.first_name?.[0]}
                    {customer.last_name?.[0]}
                  </div>

                  <div>
                    <p className="font-medium text-slate-900">
                      {customer.first_name} {customer.last_name}
                    </p>

                    <p className="text-xs text-slate-500">
                      {customer.email || "No email"}
                    </p>
                  </div>
                </div>
              </td>

              {/* Company */}
              <td className="px-5 py-4 text-slate-600">
                {customer.company || "—"}
              </td>

              {/* Phone */}
              <td className="px-5 py-4 text-slate-600">
                {customer.phone || "—"}
              </td>

              {/* Status */}
              <td className="px-5 py-4">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
                    statusStyles[customer.status] || statusStyles.inactive
                  }`}
                >
                  {customer.status}
                </span>
              </td>

              {/* Assigned user */}
              <td className="px-5 py-4 text-slate-600">
                {customer.assigned_name || "Unassigned"}
              </td>

              {/* Actions */}
              <td className="px-5 py-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onView(customer)}
                    className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-sky-600"
                    title="View customer"
                    aria-label="View customer"
                  >
                    <Eye size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onEdit(customer)}
                    disabled={readOnly || !optionsReady || submitting}
                    className="p-2 rounded-lg text-slate-500 hover:bg-sky-50 hover:text-sky-600 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit customer"
                    aria-label="Edit customer"
                  >
                    <Pencil size={17} />
                  </button>
                  {isAdmin && (
                    <button disabled={readOnly || submitting}
                      type="button"
                      onClick={() => onDelete(customer.id)}
                      className="p-2 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
                      title="Delete customer"
                      aria-label="Delete customer"
                    >
                      <Trash2 size={17} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerTable;
