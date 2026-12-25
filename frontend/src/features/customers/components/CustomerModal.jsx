import { X } from "lucide-react";
import CustomerForm from "./CustomerForm";

const CustomerModal = ({
  isOpen,
  onClose,
  customer = null,
  employees = [],
  isAdmin = false,
  onSubmit,
  loading = false,
}) => {
  if (!isOpen) return null;

  const handleClose = () => {
    if (!loading) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="customer-modal-title"
        className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <div>
            <h2
              id="customer-modal-title"
              className="text-xl font-semibold text-slate-900"
            >
              {customer ? "Edit Customer" : "New Customer"}
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              {customer
                ? "Update customer information."
                : "Add a new customer to your CRM."}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            aria-label="Close modal"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <div className="p-6">
          <CustomerForm
            key={customer?.id ?? "new"}
            customer={customer}
            employees={employees}
            isAdmin={isAdmin}
            onSubmit={onSubmit}
            onCancel={handleClose}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
};

export default CustomerModal;
