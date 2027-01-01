import { create } from "zustand";
import companyService from "../services/companyService";
import authStore from "../../auth/store/authStore";
import dashboardStore from "../../dashboard/stores/dashboardStore";
import { getSessionGeneration } from "../../../utils/sessionGeneration";
import { notifyMutation } from "../../../utils/notifications";

let requestVersion = 0;
const initialState = {
  company: null,
  loading: false,
  submitting: false,
  error: null,
};

const syncCompanyName = (name) => {
  authStore.getState().setCompanyName(name);
  dashboardStore.getState().setCompanyName(name);
};

const companyStore = create((set, get) => ({
  ...initialState,

  getCompany: async () => {
    if (get().submitting) return;
    const session = getSessionGeneration();
    const version = ++requestVersion;
    const isCurrent = () =>
      session === getSessionGeneration() && version === requestVersion;
    set({ loading: true, error: null });

    try {
      const result = await companyService.getCompanySettings();
      if (result?.success !== true || !result.data)
        throw new Error("Invalid company response");
      if (isCurrent()) {
        set({ company: result.data });
        syncCompanyName(result.data.name);
      }
    } catch (error) {
      if (isCurrent()) {
        set({
          company: null,
          error:
            error.response?.data?.message || "Unable to load company settings.",
        });
      }
    } finally {
      if (isCurrent()) set({ loading: false });
    }
  },

  updateCompany: async (data) => {
    const user = authStore.getState().user;
    if (
      !get().company ||
      get().loading ||
      get().submitting ||
      user?.role !== "admin" ||
      user.is_demo
    )
      return;
    const session = getSessionGeneration();
    const version = ++requestVersion;
    const isCurrent = () =>
      session === getSessionGeneration() && version === requestVersion;
    set({ submitting: true });

    try {
      const result = await notifyMutation(
        () => companyService.updateCompanySettings(data),
        "Company settings updated successfully",
        "Unable to save company settings.",
      );
      if (!isCurrent()) return;
      set({ company: result.data });
      syncCompanyName(result.data.name);
      return result.data;
    } finally {
      if (isCurrent()) set({ submitting: false });
    }
  },

  clearCompany: () => {
    requestVersion++;
    set(initialState);
  },
}));

export default companyStore;
