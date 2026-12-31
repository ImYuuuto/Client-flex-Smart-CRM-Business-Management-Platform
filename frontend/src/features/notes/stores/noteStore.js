import { create } from "zustand";
import { notifyMutation } from "../../../utils/notifications";
import noteService from "../services/noteService.js";

let generation = 0;
let listVersion = 0;
let optionsVersion = 0;

const initialState = {
  notes: [],
  customers: [],
  hasLoaded: false,
  loading: false,
  optionsLoading: false,
  submitting: false,
  error: null,
  optionsError: null,
};

const noteStore = create((set, get) => {
  // Prevent duplicate mutations and late responses from earlier sessions.
  const mutate = async (request, apply) => {
    if (get().submitting) return;
    const currentGeneration = generation;
    set({ submitting: true });
    try {
      const result = await request();
      if (currentGeneration !== generation) return;
      // An older list request must not overwrite this mutation.
      listVersion++;
      set((state) => ({ notes: apply(state.notes, result), loading: false }));
      return result;
    } catch (error) {
      if (currentGeneration !== generation) return;
      if ([403, 404].includes(error.response?.status)) {
        // Permissions may have changed since the list was loaded.
        set({ notes: [], hasLoaded: false });
        await Promise.all([get().getNotes(), get().getNoteOptions()]);
      }
      if (currentGeneration === generation) throw error;
    } finally {
      if (currentGeneration === generation) set({ submitting: false });
    }
  };

  return {
    ...initialState,
    getNotes: async () => {
      const currentGeneration = generation;
      const version = ++listVersion;
      const isCurrent = () => currentGeneration === generation && version === listVersion;
      set({ loading: true, error: null });
      try {
        const result = await noteService.getNotes();
        if (isCurrent()) set({ notes: result.data, hasLoaded: true });
      } catch (error) {
        if (isCurrent()) set({
          notes: [],
          hasLoaded: false,
          error: error.response?.data?.message || "Failed to retrieve notes",
        });
      } finally {
        if (isCurrent()) set({ loading: false });
      }
    },
    getNoteOptions: async () => {
      const currentGeneration = generation;
      const version = ++optionsVersion;
      const isCurrent = () => currentGeneration === generation && version === optionsVersion;
      set({ optionsLoading: true, optionsError: null });
      try {
        const result = await noteService.getNoteOptions();
        if (isCurrent()) set({ customers: result.data.customers });
      } catch (error) {
        if (isCurrent()) set({
          customers: [],
          optionsError: error.response?.data?.message || "Failed to retrieve customers",
        });
      } finally {
        if (isCurrent()) set({ optionsLoading: false });
      }
    },
    createNote: (data) => mutate(
      () => notifyMutation(
        () => noteService.createNote(data),
        "Note created successfully",
        "Failed to create note",
      ),
      (notes, result) => [result.data, ...notes.filter((note) => note.id !== result.data.id)],
    ),
    updateNote: (id, data) => mutate(
      () => notifyMutation(
        () => noteService.updateNote(id, data),
        "Note updated successfully",
        "Failed to update note",
      ),
      (notes, result) => notes.map((note) => note.id === id ? result.data : note),
    ),
    deleteNote: (id) => mutate(
      () => notifyMutation(
        () => noteService.deleteNote(id),
        "Note deleted successfully",
        "Failed to delete note",
      ),
      (notes) => notes.filter((note) => note.id !== id),
    ),
    clearNotes: () => {
      generation++;
      set(initialState);
    },
  };
});

export default noteStore;
