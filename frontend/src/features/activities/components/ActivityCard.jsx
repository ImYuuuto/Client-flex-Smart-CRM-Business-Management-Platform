import authStore from "../../auth/store/authStore";
import { Building2, Clock, Pencil, Trash2, User } from "lucide-react";
import { ACTIVITY_TYPES } from "../constants/activityTypes";

export default function ActivityCard({ activity, canModify, submitting, onEdit, onDelete }) {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  const type = ACTIVITY_TYPES.find((item) => item.value === activity.type) ?? ACTIVITY_TYPES[3];
  const Icon = type.icon;

  return (
    <article className="relative min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <span className={`absolute -left-12 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full ring-4 ring-stone-50 ${type.color}`}>
        <Icon size={17} />
      </span>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <span className={`inline-flex rounded-md px-2 py-1 text-xs font-medium ${type.color}`}>{type.singular}</span>
          <h3 className="mt-2 wrap-break-word font-semibold text-slate-900">{activity.title}</h3>
        </div>
        {!readOnly && canModify && (
          <div className="flex shrink-0 gap-1">
            <button type="button" title="Edit activity" aria-label={`Edit ${activity.title}`} disabled={submitting}
              onClick={() => onEdit(activity)} className="rounded-md p-2 text-sky-600 hover:bg-sky-50 disabled:opacity-50"><Pencil size={16} /></button>
            <button type="button" title="Delete activity" aria-label={`Delete ${activity.title}`} disabled={submitting}
              onClick={() => onDelete(activity)} className="rounded-md p-2 text-red-500 hover:bg-red-50 disabled:opacity-50"><Trash2 size={16} /></button>
          </div>
        )}
      </div>
      <p className="mt-3 whitespace-pre-wrap wrap-break-word text-sm leading-relaxed text-slate-700">{activity.description}</p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <span className="flex min-w-0 items-center gap-2"><Building2 size={15} className="shrink-0" /><span className="wrap-break-word">{activity.customer_name}</span></span>
        <span className="flex min-w-0 items-center gap-2"><User size={15} className="shrink-0" /><span className="wrap-break-word">{activity.author_name}</span></span>
        <span className="flex items-center gap-2"><Clock size={15} />
          <time dateTime={activity.activity_date}>{new Date(activity.activity_date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</time>
        </span>
      </div>
    </article>
  );
}
