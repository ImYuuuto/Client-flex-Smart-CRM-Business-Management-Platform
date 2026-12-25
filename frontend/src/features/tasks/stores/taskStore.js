import { create } from "zustand";
import taskService from "../services/taskServices";

const taskStore = create((set) => ({
  tasks: [],
  loading: false,
  submitting: false,
  error: null,
  employees: [],
  customers: [],
  optionsLoading: false,
  optionsError: null,

  getTasks: async () => {
    set({ loading: true, error: null });

    try {
      const result = await taskService.getTasks();

      set({ tasks: result.data });
    } catch (error) {
      set({
        error: error.response?.data?.message || "Failed to fetch tasks",
      });
    } finally {
      set({ loading: false });
    }
  },

  createTask: async (data) => {
    set({ submitting: true, error: null });

    try {
      const result = await taskService.createTask(data);

      set((state) => ({
        tasks: [result.data, ...state.tasks],
      }));

      return result;
    } catch (error) {
      throw error;
    } finally {
      set({ submitting: false });
    }
  },

  updateTask: async (id, data) => {
    set({ submitting: true, error: null });

    try {
      const result = await taskService.updateTask(id, data);

      set((state) => ({
        tasks: state.tasks.map((task) => (task.id === id ? result.data : task)),
      }));

      return result;
    } catch (error) {
      throw error;
    } finally {
      set({ submitting: false });
    }
  },

  updateTaskStatus: async (id, status) => {
    const result = await taskService.updateTaskStatus(id, status);

    set((state) => ({
      tasks: state.tasks.map((task) => (task.id === id ? result.data : task)),
    }));

    return result;
  },

  deleteTask: async (id) => {
    const result = await taskService.deleteTask(id);

    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    }));

    return result;
  },

  clearTasks: () => {
    set({
      tasks: [],
      loading: false,
      submitting: false,
      error: null,

      employees: [],
      customers: [],
      optionsLoading: false,
      optionsError: null,
    });
  },

  getTaskOptions: async () => {
    set({
      optionsLoading: true,
      optionsError: null,
    });

    try {
      const result = await taskService.getTaskOptions();

      set({
        employees: result.data.employees,
        customers: result.data.customers,
      });
    } catch (error) {
      set({
        employees: [],
        customers: [],
        optionsError:
          error.response?.data?.message || "Failed to fetch task options",
      });
    } finally {
      set({ optionsLoading: false });
    }
  },
}));

export default taskStore;
