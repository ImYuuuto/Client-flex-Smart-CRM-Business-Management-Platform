import { create } from "zustand";
import { notifyMutation } from "../../../utils/notifications";
import dealService from "../services/dealService";

let generation = 0;

const initialState = {
  deals: [],
  customers: [],
  employees: [],

  hasLoaded: false,
  loading: false,
  submitting: false,
  optionsLoading: false,

  error: null,
  optionsError: null,
};

const dealStore = create((set) => ({
  ...initialState,

  // Retrieve deals
  getDeals: async () => {
    const currentGeneration = generation;

    set({ loading: true, error: null });

    try {
      const result = await dealService.getDeals();

      if (currentGeneration !== generation) return;

      set({ deals: result.data, hasLoaded: true });
    } catch (error) {
      if (currentGeneration !== generation) return;

      set({
        hasLoaded: false,
        error: error.response?.data?.message || "Failed to retrieve deals",
      });
    } finally {
      if (currentGeneration === generation) {
        set({ loading: false });
      }
    }
  },

  // Retrieve form options
  getDealOptions: async () => {
    const currentGeneration = generation;

    set({ optionsLoading: true, optionsError: null });

    try {
      const result = await dealService.getDealOptions();

      if (currentGeneration !== generation) return;

      set({
        customers: result.data.customers,
        employees: result.data.employees,
      });
    } catch (error) {
      if (currentGeneration !== generation) return;

      set({
        optionsError:
          error.response?.data?.message || "Failed to retrieve deal options",
      });
    } finally {
      if (currentGeneration === generation) {
        set({ optionsLoading: false });
      }
    }
  },

  // Create deal
  createDeal: async (data) => {
    const currentGeneration = generation;

    set({ submitting: true });

    try {
      const result = await notifyMutation(
        () => dealService.createDeal(data),
        "Deal created successfully",
        "Failed to create deal",
      );

      if (currentGeneration !== generation) return;

      set((state) => ({
        deals: [result.data, ...state.deals],
      }));

      return result;
    } finally {
      if (currentGeneration === generation) {
        set({ submitting: false });
      }
    }
  },

  // Update deal
  updateDeal: async (id, data) => {
    const currentGeneration = generation;

    set({ submitting: true });

    try {
      const result = await notifyMutation(
        () => dealService.updateDeal(id, data),
        "Deal updated successfully",
        "Failed to update deal",
      );

      if (currentGeneration !== generation) return;

      set((state) => ({
        deals: state.deals.map((deal) => (deal.id === id ? result.data : deal)),
      }));

      return result;
    } finally {
      if (currentGeneration === generation) {
        set({ submitting: false });
      }
    }
  },

  // Update deal stage
  updateDealStage: async (id, stage) => {
    const currentGeneration = generation;

    set({ submitting: true });

    try {
      const result = await notifyMutation(
        () => dealService.updateDealStage(id, stage),
        "Deal stage updated successfully",
        "Failed to update deal stage",
      );

      if (currentGeneration !== generation) return;

      set((state) => ({
        deals: state.deals.map((deal) => (deal.id === id ? result.data : deal)),
      }));

      return result;
    } finally {
      if (currentGeneration === generation) {
        set({ submitting: false });
      }
    }
  },

  // Delete deal
  deleteDeal: async (id) => {
    const currentGeneration = generation;

    set({ submitting: true });

    try {
      const result = await notifyMutation(
        () => dealService.deleteDeal(id),
        "Deal deleted successfully",
        "Failed to delete deal",
      );

      if (currentGeneration !== generation) return;

      set((state) => ({
        deals: state.deals.filter((deal) => deal.id !== id),
      }));

      return result;
    } finally {
      if (currentGeneration === generation) {
        set({ submitting: false });
      }
    }
  },

  // Session cleanup
  clearDeals: () => {
    generation++;
    set(initialState);
  },
}));

export default dealStore;
