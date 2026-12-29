import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import ActivityForm from "./ActivityForm";

export default function ActivityModal({ isOpen, onClose, activity, customers, fixedCustomer = null, onSubmit, loading }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, [isOpen]);

  return (
    <dialog ref={dialogRef} aria-labelledby="activity-modal-title"
      className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl backdrop:bg-slate-950/50"
      onCancel={(e) => { e.preventDefault(); if (!loading) onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget && !loading) onClose(); }}>
      {isOpen && (
        <div>
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <h2 id="activity-modal-title" className="text-xl font-semibold text-slate-900">
              {activity ? "Edit Activity" : "Log New Activity"}
            </h2>
            <button type="button" aria-label="Close modal" disabled={loading} onClick={onClose}
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 disabled:opacity-50"><X size={22} /></button>
          </div>
          <div className="p-6">
            <ActivityForm key={activity?.id ?? "new"} activity={activity} customers={customers} fixedCustomer={fixedCustomer}
              onSubmit={onSubmit} onCancel={onClose} loading={loading} />
          </div>
        </div>
      )}
    </dialog>
  );
}
