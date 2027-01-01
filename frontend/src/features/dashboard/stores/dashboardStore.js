import { create } from "zustand";
import dashboardService from "../services/dashboardService";

let generation = 0;
let requestVersion = 0;

const initialState = { data: null, period: "30d", loading: false, error: null };

const dashboardStore = create((set, get) => ({
  ...initialState,
  setPeriod: (period) => {
    if (get().period === period) return;
    requestVersion++;
    set({ period, data: null, loading: true, error: null });
  },
  getDashboard: async () => {
    const currentGeneration = generation;
    const version = ++requestVersion;
    const isCurrent = () =>
      generation === currentGeneration && requestVersion === version;
    const period = get().period;
    set({ loading: true, error: null });
    try {
      const result = await dashboardService.getDashboard(period);
      if (isCurrent()) set({ data: result.data });
    } catch (error) {
      if (isCurrent())
        set({
          data: null,
          error: error.response?.data?.message || "Failed to load dashboard",
        });
    } finally {
      if (isCurrent()) set({ loading: false });
    }
  },
  setCompanyName: (name) => {
    const { data, loading } = get();
    if (data) set({ data: { ...data, company: { ...data.company, name } } });
    // An in-flight dashboard response could still contain the previous name.
    if (loading) get().getDashboard();
  },
  clearDashboard: () => {
    generation++;
    requestVersion++;
    set(initialState);
  },
}));

export default dashboardStore;
