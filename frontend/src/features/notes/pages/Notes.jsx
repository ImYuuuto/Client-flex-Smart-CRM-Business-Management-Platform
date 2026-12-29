import { useEffect, useState } from "react";
import { Plus, StickyNote } from "lucide-react";
import authStore from "../../auth/store/authStore";
import noteStore from "../stores/noteStore";
import NoteCard from "../components/NoteCard";
import NoteFilters from "../components/NoteFilters";
import NoteModal from "../components/NoteModal";
import { filterNotes } from "../utils/filterNotes";

const initialFilters = { search: "", customer_id: "" };

export default function Notes() {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  const user = authStore((state) => state.user);
  const {
    notes, customers, loading, submitting, optionsLoading, error, optionsError,
    getNotes, getNoteOptions, createNote, updateNote, deleteNote,
  } = noteStore();

  const [filters, setFilters] = useState(initialFilters);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [mutationError, setMutationError] = useState("");

  useEffect(() => {
    getNotes();
    getNoteOptions();
  }, [getNotes, getNoteOptions]);

  const canModify = (note) => user?.role === "admin" ||
    (user?.role === "employee" && note.user_id === user.id);
  const canCreate = !optionsLoading && !optionsError && customers.length > 0;

  const filterCustomers = [
    ...new Map([
      ...notes.map((note) => ({ id: note.customer_id, first_name: note.customer_name, last_name: "" })),
      ...customers,
    ].map((customer) => [customer.id, customer])).values(),
  ];
  const filteredNotes = filterNotes(notes, filters);

  const handleCreate = () => {
    if (!canCreate || submitting) return;
    setSelectedNote(null);
    setIsModalOpen(true);
  };
  const handleEdit = (note) => {
    if (!canModify(note) || submitting) return;
    setSelectedNote(note);
    setIsModalOpen(true);
  };
  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedNote(null);
  };
  const handleSubmit = async (data) => {
    const result = selectedNote ? await updateNote(selectedNote.id, data) : await createNote(data);
    if (result) handleClose();
  };
  const handleDelete = async (note) => {
    if (!canModify(note) || submitting || !window.confirm(`Delete "${note.title}"?`)) return;
    setMutationError("");
    try {
      await deleteNote(note.id);
    } catch (error) {
      setMutationError(error.response?.data?.message || "Failed to delete note");
    }
  };

  return (
    <div className="min-w-0 space-y-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notes</h1>
          <p className="mt-1 text-sm text-slate-500">Keep track of customer conversations and important information.</p>
        </div>
        <button type="button" onClick={handleCreate} disabled={readOnly || !canCreate || submitting || loading || Boolean(error)}
          className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50">
          <Plus size={18} /> New Note
        </button>
      </div>
      {optionsError && (
        <div role="alert" className="flex items-center justify-between rounded-lg bg-red-50 p-4 text-sm text-red-600">
          <span>{optionsError}</span><button onClick={getNoteOptions} className="font-semibold underline">Retry</button>
        </div>
      )}
      {!optionsLoading && !optionsError && customers.length === 0 && !loading && (
        <div className="rounded-lg bg-amber-50 p-4 text-sm text-amber-700">You need an available customer before creating a note.</div>
      )}
      {mutationError && <div role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-600">{mutationError}</div>}
      <NoteFilters filters={filters} onChange={setFilters} customers={filterCustomers} />
      {loading ? (
        <p className="py-16 text-center text-slate-500">Loading notes...</p>
      ) : error ? (
        <div role="alert" className="rounded-xl bg-red-50 p-6 text-center text-red-600">
          <p>{error}</p><button onClick={getNotes} className="mt-2 font-medium underline">Try again</button>
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-500">{filteredNotes.length} {filteredNotes.length === 1 ? "note" : "notes"} found</p>
          {filteredNotes.length ? (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
              {filteredNotes.map((note) => (
                <NoteCard key={note.id} note={note} canModify={canModify(note)} submitting={submitting}
                  onEdit={handleEdit} onDelete={handleDelete} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white py-16 text-center text-slate-500">
              <StickyNote className="mx-auto mb-3 text-slate-400" size={32} />
              {notes.length ? "No notes match your filters." : "No notes yet."}
            </div>
          )}
        </>
      )}
      <NoteModal isOpen={isModalOpen} onClose={handleClose} note={selectedNote}
        customers={customers} onSubmit={handleSubmit} loading={submitting} />
    </div>
  );
}
