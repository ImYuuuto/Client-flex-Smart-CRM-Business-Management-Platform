import authStore from "../../../auth/store/authStore";
import { useState } from "react";
import { Plus } from "lucide-react";
import TaskTable from "../../../tasks/components/TaskTable";
import TaskModal from "../../../tasks/components/TaskModal";
import taskStore from "../../../tasks/stores/taskStore";
import customerDetailsStore from "../../stores/customerDetailsStore";

export default function CustomerTasks({ customer, tasks, employees, isAdmin, optionsReady, busy }) {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  const { createTask, updateTask, updateTaskStatus, deleteTask } = taskStore();
  const { runMutation, clearMutationError } = customerDetailsStore();
  const [modal, setModal] = useState(null);
  const canAssign = optionsReady && employees.length > 0;

  const openModal = (task = null) => {
    clearMutationError();
    setModal({ task });
  };

  const handleSubmit = async (data) => {
    const payload = { ...data, customer_id: customer.id };
    const result = await runMutation(() =>
      modal.task ? updateTask(modal.task.id, payload) : createTask(payload),
    );
    if (result) setModal(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this task?")) {
      runMutation(() => deleteTask(id)).catch(() => {}); // Error is shown by the details store.
    }
  };

  const fixedCustomer = { ...customer, name: `${customer.first_name} ${customer.last_name}` };
  const isOpen = Boolean(modal) && (!modal.task || tasks.some((task) => task.id === modal.task.id));

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold text-slate-900">Customer tasks</h2>
        {isAdmin && (
          <button type="button" disabled={readOnly || busy || !canAssign} onClick={() => openModal()}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50">
            <Plus size={16} /> New Task
          </button>
        )}
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <TaskTable tasks={tasks} isAdmin={isAdmin} optionsReady={canAssign} submitting={busy}
          onEdit={openModal} onDelete={handleDelete}
          onComplete={(id) => runMutation(() => updateTaskStatus(id, "completed")).catch(() => {})} />
      </div>
      {isAdmin && (
        <TaskModal isOpen={isOpen} task={modal?.task} employees={employees}
          customers={[fixedCustomer]} fixedCustomer={fixedCustomer} loading={busy}
          onClose={() => setModal(null)} onSubmit={handleSubmit} />
      )}
    </section>
  );
}
