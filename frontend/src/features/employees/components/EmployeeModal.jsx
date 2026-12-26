import { X } from "lucide-react";
import EmployeeForm from "./EmployeeForm";

const EmployeeModal = ({
  isOpen,
  onClose,
  employee = null,
  onSubmit,
  loading = false,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center
        justify-center bg-black/50 p-4"
      onClick={() => !loading && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="employee-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-lg
          overflow-y-auto rounded-xl bg-white shadow-xl"
      >
        <div
          className="flex items-center justify-between
          border-b border-slate-200 px-6 py-4"
        >
          <h2
            id="employee-modal-title"
            className="text-lg font-semibold text-slate-900"
          >
            {employee ? "Edit Employee" : "Create Employee"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Close modal"
            className="rounded-lg p-2 text-slate-500
              hover:bg-slate-100 disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <EmployeeForm
            key={employee?.id ?? "new"}
            employee={employee}
            onSubmit={onSubmit}
            onCancel={onClose}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
};

export default EmployeeModal;
