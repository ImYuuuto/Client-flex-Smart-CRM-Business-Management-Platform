import authStore from "../../auth/store/authStore";
import { Pencil, Trash2 } from "lucide-react";
import { DEAL_STAGES } from "../constants/dealStages";

export default function DealTable({
  deals = [],
  onEdit,
  onDelete,
  onStageChange,
  isAdmin = false,
  submitting = false,
  optionsReady = true,
}) {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full whitespace-nowrap text-left text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            {[
              "Deal",
              "Customer",
              "Value",
              "Stage",
              "Assigned To",
              "Expected Close",
              "Actions",
            ].map((header) => (
              <th key={header} className="px-5 py-4 font-medium">
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {deals.map((deal) => {
            const stage = DEAL_STAGES.find((item) => item.value === deal.stage);

            return (
              <tr key={deal.id} className="hover:bg-slate-50">
                <td className="px-5 py-4 font-medium text-slate-900">
                  {deal.title}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {deal.customer_name || "Restricted customer"}
                </td>

                <td className="px-5 py-4 font-semibold text-slate-900">
                  {Number(deal.value).toLocaleString("en-MA")} MAD
                </td>

                <td className="px-5 py-4">
                  <select
                    aria-label={`Stage for ${deal.title}`}
                    value={deal.stage}
                    disabled={readOnly || submitting}
                    onChange={(e) => onStageChange(deal.id, e.target.value)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium outline-none disabled:opacity-50 ${stage?.color || ""}`}
                  >
                    {DEAL_STAGES.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {deal.assigned_name}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {deal.expected_close_date?.slice(0, 10) || "—"}
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      title="Edit deal"
                      aria-label="Edit deal"
                      disabled={readOnly || submitting || !optionsReady}
                      onClick={() => onEdit(deal)}
                      className="rounded-lg p-2 text-sky-600 hover:bg-sky-50 disabled:opacity-50"
                    >
                      <Pencil size={17} />
                    </button>

                    {isAdmin && (
                      <button
                        type="button"
                        title="Delete deal"
                        aria-label="Delete deal"
                        disabled={readOnly || submitting}
                        onClick={() => onDelete(deal)}
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        <Trash2 size={17} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}

          {deals.length === 0 && (
            <tr>
              <td colSpan={7} className="px-5 py-12 text-center text-slate-500">
                No deals found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
