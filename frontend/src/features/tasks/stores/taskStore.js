import { create } from "zustand";
import taskServices from "../services/taskServices";

let generation = 0;

const taskStore = create((set) => ({
  tasks: [],
  employees: [],
  customers: [],

  loading: false,
  submitting: false,
  optionsLoading: false,

  error: null,
  optionsError: null,

  // Get tasks
  getTasks: async () => {
    const currentGeneration = generation;

    set({ loading: true, error: null });

    try {
      const result = await taskServices.getTasks();

      if (currentGeneration !== generation) return;

      set({ tasks: result.data });
    } catch (error) {
      if (currentGeneration !== generation) return;

      set({
        error: error.response?.data?.message || "Failed to fetch tasks",
      });
    } finally {
      if (currentGeneration === generation) {
        set({ loading: false });
      }
    }
  },

  // Get assignment options
  getTaskOptions: async () => {
    const currentGeneration = generation;

    set({ optionsLoading: true, optionsError: null });

    try {
      const result = await taskServices.getTaskOptions();

      if (currentGeneration !== generation) return;

      set({
        employees: result.data.employees,
        customers: result.data.customers,
      });
    } catch (error) {
      if (currentGeneration !== generation) return;

      set({
        employees: [],
        customers: [],
        optionsError:
          error.response?.data?.message || "Failed to fetch task options",
      });
    } finally {
      if (currentGeneration === generation) {
        set({ optionsLoading: false });
      }
    }
  },

  // Create task
  createTask: async (data) => {
    const currentGeneration = generation;

    set({ submitting: true });

    try {
      const result = await taskService.createTask(data);

      if (currentGeneration !== generation) return;

      set((state) => ({
        tasks: [result.data, ...state.tasks],
      }));

      return result;
    } finally {
      if (currentGeneration === generation) {
        set({ submitting: false });
      }
    }
  },

  // Update task
  updateTask: async (id, data) => {
    const currentGeneration = generation;

    set({ submitting: true });

    try {
      const result = await taskService.updateTask(id, data);

      if (currentGeneration !== generation) return;

      set((state) => ({
        tasks: state.tasks.map((task) => (task.id === id ? result.data : task)),
      }));

      return result;
    } finally {
      if (currentGeneration === generation) {
        set({ submitting: false });
      }
    }
  },

  // Update task status
  updateTaskStatus: async (id, status) => {
    const currentGeneration = generation;

    const result = await taskService.updateTaskStatus(id, status);

    if (currentGeneration !== generation) return;

    set((state) => ({
      tasks: state.tasks.map((task) => (task.id === id ? result.data : task)),
    }));

    return result;
  },

  // Delete task
  deleteTask: async (id) => {
    const currentGeneration = generation;

    const result = await taskService.deleteTask(id);

    if (currentGeneration !== generation) return;

    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    }));

    return result;
  },

  // Clear store
  clearTasks: () => {
    generation++;

    set({
      tasks: [],
      employees: [],
      customers: [],
      loading: false,
      submitting: false,
      optionsLoading: false,
      error: null,
      optionsError: null,
    });
  },
}));

export default taskStore;
