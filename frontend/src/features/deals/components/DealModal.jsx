import { X } from "lucide-react";
import DealForm from "./DealForm";

export default function DealModal({
  isOpen,
  onClose,
  deal = null,
  customers = [],
  fixedCustomer = null,
  employees = [],
  isAdmin = false,
  onSubmit,
  loading = false,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onClick={() => !loading && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="deal-modal-title"
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2
              id="deal-modal-title"
              className="text-xl font-semibold text-slate-900"
            >
              {deal ? "Edit Deal" : "Create New Deal"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {deal
                ? "Update the deal information."
                : "Add a new opportunity to your sales pipeline."}
            </p>
          </div>

          <button
            type="button"
            aria-label="Close modal"
            disabled={loading}
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 disabled:opacity-50"
          >
            <X size={22} />
          </button>
        </div>

        <div className="p-6">
          <DealForm
            key={deal?.id ?? "new"}
            deal={deal}
            customers={customers}
            fixedCustomer={fixedCustomer}
            employees={employees}
            isAdmin={isAdmin}
            onSubmit={onSubmit}
            onCancel={onClose}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}
