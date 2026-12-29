import authStore from "../../auth/store/authStore";
import { Building2, CalendarDays, Pencil, Trash2, User } from "lucide-react";

export default function NoteCard({ note, canModify, submitting, onEdit, onDelete }) {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  return (
    <article className="min-w-0 flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h2 className="min-w-0 wrap-break-word font-semibold text-slate-900">{note.title}</h2>
        {!readOnly && canModify && (
          <div className="flex shrink-0 gap-1">
            <button type="button" aria-label={`Edit ${note.title}`} title="Edit note"
              disabled={submitting} onClick={() => onEdit(note)}
              className="rounded-md p-1.5 text-sky-600 hover:bg-sky-50 disabled:opacity-50">
              <Pencil size={16} />
            </button>
            <button type="button" aria-label={`Delete ${note.title}`} title="Delete note"
              disabled={submitting} onClick={() => onDelete(note)}
              className="rounded-md p-1.5 text-red-500 hover:bg-red-50 disabled:opacity-50">
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>
      <p className="mt-3 mb-5 whitespace-pre-wrap wrap-break-word text-sm leading-relaxed text-slate-700">{note.content}</p>
      <div className="mt-auto space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
        <div className="flex items-center gap-2"><Building2 size={15} className="shrink-0" /><span className="wrap-break-word">{note.customer_name}</span></div>
        <div className="flex items-center gap-2"><User size={15} className="shrink-0" /><span className="wrap-break-word">{note.author_name}</span></div>
        <div className="flex items-center gap-2"><CalendarDays size={15} className="shrink-0" /><time dateTime={note.created_at}>{new Date(note.created_at).toLocaleDateString("en-MA", { dateStyle: "medium" })}</time></div>
      </div>
    </article>
  );
}
