import { api } from "../../../api/api";

const noteService = {
  getNotes: async () => (await api.get("/notes")).data,
  getNoteOptions: async () => (await api.get("/notes/options")).data,
  getNoteById: async (id) => (await api.get(`/notes/${id}`)).data,
  createNote: async (data) => (await api.post("/notes", data)).data,
  updateNote: async (id, data) => (await api.put(`/notes/${id}`, data)).data,
  deleteNote: async (id) => (await api.delete(`/notes/${id}`)).data,
};

export default noteService;
