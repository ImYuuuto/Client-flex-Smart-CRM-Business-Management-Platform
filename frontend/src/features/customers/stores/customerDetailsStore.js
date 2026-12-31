import { create } from "zustand";
import customerService from "../services/customerService";
import { notifyMutation } from "../../../utils/notifications";

let generation = 0;
let pageVersion = 0;
let requestVersion = 0;

const initialState = {
  customerId: null,
  data: null,
  loading: false,
  submitting: false,
  error: null,
  errorStatus: null,
  mutationError: null,
};

const customerDetailsStore = create((set, get) => ({
  ...initialState,

  openCustomer: (id) => {
    pageVersion++;
    set({ ...initialState, customerId: String(id) });
    return get().refreshDetails();
  },

  refreshDetails: async () => {
    const id = get().customerId;
    if (id === null) return;

    const session = generation;
    const version = ++requestVersion;
    const isCurrent = () => session === generation && version === requestVersion;
    set({ loading: true, error: null, errorStatus: null });

    try {
      const result = await customerService.getCustomerDetails(id);
      if (isCurrent()) set({ data: result.data });
    } catch (error) {
      if (isCurrent()) {
        set({
          data: null,
          error: error.response?.data?.message || "Failed to retrieve customer details",
          errorStatus: error.response?.status ?? null,
        });
      }
    } finally {
      if (isCurrent()) set({ loading: false });
    }
  },

  // Run an existing feature-store action, then refresh the customer overview.
  runMutation: async (operation) => {
    const { customerId, data, loading, submitting } = get();
    if (!data || loading || submitting) return;

    const session = generation;
    const page = pageVersion;
    const isCurrent = () => session === generation && page === pageVersion;
    set({ submitting: true, mutationError: null });

    try {
      await notifyMutation(() => customerService.getCustomerById(customerId),
        null, "Unable to verify customer access");
      if (!isCurrent()) return;

      const result = await operation();
      if (session !== generation) return;

      if (result && get().customerId === customerId) {
        await get().refreshDetails();
      }
      return isCurrent() ? result : undefined;
    } catch (error) {
      if (session !== generation) return;
      if ([403, 404].includes(error.response?.status) && get().customerId === customerId) {
        await get().refreshDetails();
      }
      if (isCurrent()) {
        set({ mutationError: error.response?.data?.message || "Failed to save changes" });
        throw error;
      }
    } finally {
      if (isCurrent()) set({ submitting: false });
    }
  },

  clearMutationError: () => set({ mutationError: null }),

  leaveCustomer: (id) => {
    if (get().customerId !== String(id)) return;
    pageVersion++;
    requestVersion++;
    set(initialState);
  },

  clearDetails: () => {
    generation++;
    pageVersion++;
    requestVersion++;
    set(initialState);
  },
}));

export default customerDetailsStore;
