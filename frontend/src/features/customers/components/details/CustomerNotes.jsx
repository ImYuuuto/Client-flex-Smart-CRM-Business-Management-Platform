import authStore from "../../../auth/store/authStore";
import { useState } from "react";
import { Plus } from "lucide-react";
import NoteCard from "../../../notes/components/NoteCard";
import NoteModal from "../../../notes/components/NoteModal";
import noteStore from "../../../notes/stores/noteStore";
import customerDetailsStore from "../../stores/customerDetailsStore";

export default function CustomerNotes({ customer, notes, isAdmin, userId, busy }) {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  const { createNote, updateNote, deleteNote } = noteStore();
  const { runMutation, clearMutationError } = customerDetailsStore();
  const [modal, setModal] = useState(null);
  const canModify = (note) => isAdmin || note.user_id === userId;

  const openModal = (note = null) => {
    clearMutationError();
    setModal({ note });
  };

  const handleSubmit = async (data) => {
    const result = await runMutation(() =>
      modal.note ? updateNote(modal.note.id, data) : createNote({ ...data, customer_id: customer.id }),
    );
    if (result) setModal(null);
  };

  const handleDelete = (note) => {
    if (canModify(note) && window.confirm(`Delete "${note.title}"?`)) {
      runMutation(() => deleteNote(note.id)).catch(() => {});
    }
  };

  const isOpen = Boolean(modal) && (!modal.note || notes.some((note) => note.id === modal.note.id));

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold text-slate-900">Customer notes</h2>
        <button type="button" disabled={readOnly || busy} onClick={() => openModal()}
          className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50">
          <Plus size={16} /> New Note
        </button>
      </div>
      {notes.length ? (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {notes.map((note) => <NoteCard key={note.id} note={note} canModify={canModify(note)}
            submitting={busy} onEdit={openModal} onDelete={handleDelete} />)}
        </div>
      ) : <p className="rounded-xl border border-slate-200 bg-white py-12 text-center text-sm text-slate-500">No notes yet.</p>}
      <NoteModal isOpen={isOpen} note={modal?.note} customers={[customer]} fixedCustomer={customer}
        loading={busy} onClose={() => setModal(null)} onSubmit={handleSubmit} />
    </section>
  );
}
