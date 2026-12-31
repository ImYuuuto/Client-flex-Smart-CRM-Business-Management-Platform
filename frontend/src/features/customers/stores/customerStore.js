import { create } from "zustand";
import { notifyMutation } from "../../../utils/notifications";
import customerService from "../services/customerService";

let generation = 0;

const customerStore = create((set) => ({
  customers: [],
  employees: [],

  hasLoaded: false,
  loading: false,
  submitting: false,
  optionsLoading: false,

  error: null,
  optionsError: null,

  getCustomers: async () => {
    const currentGeneration = generation;

    set({ loading: true, error: null });

    try {
      const result = await customerService.getCustomers();

      if (currentGeneration !== generation) return;

      set({ customers: result.data, hasLoaded: true });
    } catch (error) {
      if (currentGeneration !== generation) return;

      set({
        hasLoaded: false,
        error: error.response?.data?.message || "Failed to fetch customers",
      });
    } finally {
      if (currentGeneration === generation) {
        set({ loading: false });
      }
    }
  },

  getCustomerOptions: async () => {
    const currentGeneration = generation;

    set({ optionsLoading: true, optionsError: null });

    try {
      const result = await customerService.getCustomerOptions();

      if (currentGeneration !== generation) return;

      set({ employees: result.data.employees });
    } catch (error) {
      if (currentGeneration !== generation) return;

      set({
        employees: [],
        optionsError:
          error.response?.data?.message || "Failed to fetch customer options",
      });
    } finally {
      if (currentGeneration === generation) {
        set({ optionsLoading: false });
      }
    }
  },

  createCustomer: async (data) => {
    const currentGeneration = generation;

    set({ submitting: true });

    try {
      const result = await notifyMutation(
        () => customerService.createCustomer(data),
        "Customer created successfully",
        "Failed to create customer",
      );

      if (currentGeneration !== generation) return;

      set((state) => ({
        customers: [result.data, ...state.customers],
      }));

      return result;
    } finally {
      if (currentGeneration === generation) {
        set({ submitting: false });
      }
    }
  },

  updateCustomer: async (id, data) => {
    const currentGeneration = generation;

    set({ submitting: true });

    try {
      const result = await notifyMutation(
        () => customerService.updateCustomer(id, data),
        "Customer updated successfully",
        "Failed to update customer",
      );

      if (currentGeneration !== generation) return;

      set((state) => ({
        customers: state.customers.map((customer) =>
          customer.id === id ? result.data : customer,
        ),
      }));

      return result;
    } finally {
      if (currentGeneration === generation) {
        set({ submitting: false });
      }
    }
  },

  deleteCustomer: async (id) => {
    const currentGeneration = generation;

    const result = await notifyMutation(
      () => customerService.deleteCustomer(id),
      "Customer deleted successfully",
      "Failed to delete customer",
    );

    if (currentGeneration !== generation) return;

    set((state) => ({
      customers: state.customers.filter((customer) => customer.id !== id),
    }));

    return result;
  },

  clearCustomers: () => {
    generation++;

    set({
      customers: [],
      employees: [],
      hasLoaded: false,
      loading: false,
      submitting: false,
      optionsLoading: false,
      error: null,
      optionsError: null,
    });
  },
}));

export default customerStore;
