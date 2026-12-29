import authStore from "../../auth/store/authStore";
import { Pencil, Trash2, User, Building2, CalendarDays } from "lucide-react";

import { DEAL_STAGES } from "../constants/dealStages";

export default function DealCard({
  deal,
  onEdit,
  onDelete,
  onStageChange,
  isAdmin = false,
  submitting = false,
  optionsReady = true,
}) {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <h3 className="wrap-break-word font-semibold text-slate-900">
          {deal.title}
        </h3>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            title="Edit deal"
            aria-label="Edit deal"
            disabled={readOnly || submitting || !optionsReady}
            onClick={() => onEdit(deal)}
            className="rounded-md p-1.5 text-sky-600 hover:bg-sky-50 disabled:opacity-50"
          >
            <Pencil size={15} />
          </button>

          {isAdmin && (
            <button
              type="button"
              title="Delete deal"
              aria-label="Delete deal"
              disabled={readOnly || submitting}
              onClick={() => onDelete(deal)}
              className="rounded-md p-1.5 text-red-500 hover:bg-red-50 disabled:opacity-50"
            >
              <Trash2 size={15} />
            </button>
          )}
        </div>
      </div>

      <p className="mt-2 text-lg font-bold text-slate-900">
        {Number(deal.value).toLocaleString("en-MA")} MAD
      </p>

      <div className="mt-4 space-y-2 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Building2 size={14} />
          <span>{deal.customer_name || "Restricted customer"}</span>
        </div>

        <div className="flex items-center gap-2">
          <User size={14} />
          <span>{deal.assigned_name}</span>
        </div>

        <div className="flex items-center gap-2">
          <CalendarDays size={14} />
          <span>
            {deal.expected_close_date?.slice(0, 10) || "No closing date"}
          </span>
        </div>
      </div>

      {deal.description && (
        <p className="mt-3 line-clamp-2 text-xs text-slate-500">
          {deal.description}
        </p>
      )}

      <select
        aria-label={`Stage for ${deal.title}`}
        value={deal.stage}
        disabled={readOnly || submitting}
        onChange={(e) => onStageChange(deal.id, e.target.value)}
        className="mt-4 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 outline-none focus:border-sky-500 disabled:opacity-50"
      >
        {DEAL_STAGES.map((stage) => (
          <option key={stage.value} value={stage.value}>
            {stage.label}
          </option>
        ))}
      </select>
    </div>
  );
}
