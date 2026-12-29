import authStore from "../../../auth/store/authStore";
import { useState } from "react";
import { Plus } from "lucide-react";
import ActivityTimeline from "../../../activities/components/ActivityTimeline";
import ActivityModal from "../../../activities/components/ActivityModal";
import activityStore from "../../../activities/stores/activityStore";
import customerDetailsStore from "../../stores/customerDetailsStore";

export default function CustomerActivities({ customer, activities, isAdmin, userId, busy }) {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  const { createActivity, updateActivity, deleteActivity } = activityStore();
  const { runMutation, clearMutationError } = customerDetailsStore();
  const [modal, setModal] = useState(null);
  const canModify = (activity) => isAdmin || activity.user_id === userId;

  const openModal = (activity = null) => {
    clearMutationError();
    setModal({ activity });
  };

  const handleSubmit = async (data) => {
    const result = await runMutation(() =>
      modal.activity ? updateActivity(modal.activity.id, data) : createActivity({ ...data, customer_id: customer.id }),
    );
    if (result) setModal(null);
  };

  const handleDelete = (activity) => {
    if (canModify(activity) && window.confirm(`Delete "${activity.title}"?`)) {
      runMutation(() => deleteActivity(activity.id)).catch(() => {});
    }
  };

  const isOpen = Boolean(modal) && (!modal.activity || activities.some((activity) => activity.id === modal.activity.id));

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold text-slate-900">Customer activities</h2>
        <button type="button" disabled={readOnly || busy} onClick={() => openModal()}
          className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50">
          <Plus size={16} /> Log Activity
        </button>
      </div>
      <ActivityTimeline activities={activities} canModify={canModify} submitting={busy}
        onEdit={openModal} onDelete={handleDelete} />
      <ActivityModal isOpen={isOpen} activity={modal?.activity} customers={[customer]} fixedCustomer={customer}
        loading={busy} onClose={() => setModal(null)} onSubmit={handleSubmit} />
    </section>
  );
}
