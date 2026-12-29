import authStore from "../../../auth/store/authStore";
import { useState } from "react";
import { Plus } from "lucide-react";
import DealTable from "../../../deals/components/DealTable";
import DealModal from "../../../deals/components/DealModal";
import dealStore from "../../../deals/stores/dealStore";
import customerDetailsStore from "../../stores/customerDetailsStore";

export default function CustomerDeals({ customer, deals, employees, isAdmin, optionsReady, busy }) {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  const { createDeal, updateDeal, updateDealStage, deleteDeal } = dealStore();
  const { runMutation, clearMutationError } = customerDetailsStore();
  const [modal, setModal] = useState(null);
  const canAssign = !isAdmin || (optionsReady && employees.length > 0);

  const openModal = (deal = null) => {
    clearMutationError();
    setModal({ deal });
  };

  const handleSubmit = async (data) => {
    const payload = { ...data, customer_id: customer.id };
    const result = await runMutation(() =>
      modal.deal ? updateDeal(modal.deal.id, payload) : createDeal(payload),
    );
    if (result) setModal(null);
  };

  const handleDelete = (deal) => {
    if (window.confirm(`Delete "${deal.title}"?`)) {
      runMutation(() => deleteDeal(deal.id)).catch(() => {});
    }
  };

  const isOpen = Boolean(modal) && (!modal.deal || deals.some((deal) => deal.id === modal.deal.id));

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold text-slate-900">Customer deals</h2>
        <button type="button" disabled={readOnly || busy || !canAssign} onClick={() => openModal()}
          className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50">
          <Plus size={16} /> New Deal
        </button>
      </div>
      <DealTable deals={deals} isAdmin={isAdmin} optionsReady={canAssign} submitting={busy}
        onEdit={openModal} onDelete={handleDelete}
        onStageChange={(id, stage) => runMutation(() => updateDealStage(id, stage)).catch(() => {})} />
      <DealModal isOpen={isOpen} deal={modal?.deal} employees={employees} isAdmin={isAdmin}
        customers={[customer]} fixedCustomer={customer} loading={busy}
        onClose={() => setModal(null)} onSubmit={handleSubmit} />
    </section>
  );
}
