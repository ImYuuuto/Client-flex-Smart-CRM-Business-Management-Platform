import authStore from "../../../auth/store/authStore";
import { useState } from "react";
import { ArrowLeft, Pencil } from "lucide-react";
import { Link } from "react-router-dom";
import CustomerModal from "../CustomerModal";
import customerStore from "../../stores/customerStore";
import customerDetailsStore from "../../stores/customerDetailsStore";

const statusStyles = {
  lead: "bg-sky-100 text-sky-700",
  prospect: "bg-amber-100 text-amber-700",
  customer: "bg-green-100 text-green-700",
  inactive: "bg-slate-100 text-slate-600",
};

export default function CustomerHeader({ customer, employees, isAdmin, optionsReady, busy }) {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  const updateCustomer = customerStore((state) => state.updateCustomer);
  const { runMutation, clearMutationError } = customerDetailsStore();
  const [isOpen, setIsOpen] = useState(false);

  const handleEdit = () => {
    clearMutationError();
    setIsOpen(true);
  };

  const handleSubmit = async (data) => {
    const result = await runMutation(() => updateCustomer(customer.id, data));
    if (result) setIsOpen(false);
  };

  return (
    <div className="space-y-4">
      <Link to="/customers" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-sky-700">
        <ArrowLeft size={17} /> Back to Customers
      </Link>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xl font-semibold uppercase text-sky-700">
            {customer.first_name?.[0]}{customer.last_name?.[0]}
          </div>
          <div className="min-w-0">
            <h1 className="wrap-break-word text-2xl font-bold text-slate-900">{customer.first_name} {customer.last_name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <p className="text-sm text-slate-500">{customer.company || "No company"}</p>
              <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusStyles[customer.status] || statusStyles.inactive}`}>{customer.status}</span>
            </div>
          </div>
        </div>
        <button type="button" onClick={handleEdit} disabled={readOnly || busy || !optionsReady}
          className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50">
          <Pencil size={16} /> Edit Customer
        </button>
      </div>
      <CustomerModal isOpen={isOpen} customer={customer} employees={employees} isAdmin={isAdmin}
        onClose={() => setIsOpen(false)} onSubmit={handleSubmit} loading={busy} />
    </div>
  );
}
