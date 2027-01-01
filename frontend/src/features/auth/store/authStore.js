import { create } from "zustand";
import {
  login,
  register,
  getMe,
  logout,
  changePassword,
} from "../services/authService";
import {
  advanceSessionGeneration,
  getSessionGeneration,
} from "../../../utils/sessionGeneration";
import { notify, notifyMutation } from "../../../utils/notifications";

const authStore = create((set, get) => ({
  user: null,
  loading: false,
  checkingAuth: true,
  authError: null,

  login: async (data) => {
    const generation = advanceSessionGeneration();
    notify.dismiss();
    set({ loading: true, authError: null });
    try {
      const result = await notifyMutation(
        async () => {
          const response = await login(data);
          if (!response?.data?.id)
            throw new Error("Server temporarily unavailable");
          return response;
        },
        "Logged in successfully",
        "Login failed. Please try again.",
      );
      if (generation !== getSessionGeneration()) return;
      advanceSessionGeneration();
      set({ user: result.data, checkingAuth: false, loading: false });
      return result;
    } finally {
      if (generation === getSessionGeneration()) set({ loading: false });
    }
  },

  register: async (data) => {
    const generation = getSessionGeneration();
    set({ loading: true });
    try {
      const result = await notifyMutation(
        () => register(data),
        "Company registered successfully",
        "Registration failed. Please try again.",
      );
      if (generation === getSessionGeneration()) return result;
    } finally {
      if (generation === getSessionGeneration()) set({ loading: false });
    }
  },

  checkAuth: async () => {
    const generation = getSessionGeneration();
    set({ checkingAuth: true, authError: null });
    try {
      const result = await getMe();
      if (!result?.success || !result.data?.id)
        throw new Error("Server temporarily unavailable");
      if (generation === getSessionGeneration()) set({ user: result.data });
    } catch (error) {
      if (generation !== getSessionGeneration()) return;
      if ([401, 403].includes(error.response?.status)) {
        const { default: clearSession } =
          await import("../../../utils/clearSession");
        if (generation === getSessionGeneration()) clearSession();
      } else {
        set({
          authError:
            "The server is temporarily unavailable. It may be waking up. Please retry.",
        });
      }
    } finally {
      if (generation === getSessionGeneration()) set({ checkingAuth: false });
    }
  },

  logout: async () => {
    const generation = getSessionGeneration();
    set({ loading: true });
    try {
      const result = await notifyMutation(
        () => logout(),
        null,
        "Unable to log out. Please retry.",
      );
      if (generation !== getSessionGeneration()) return;
      advanceSessionGeneration();
      set({ user: null, authError: null, loading: false });
      return result;
    } finally {
      if (generation === getSessionGeneration()) set({ loading: false });
    }
  },

  changePassword: async (data) => {
    if (get().loading || !get().user || get().user.is_demo) return;
    const generation = getSessionGeneration();
    set({ loading: true });
    try {
      const { default: clearSession } =
        await import("../../../utils/clearSession");
      if (generation !== getSessionGeneration()) return;

      const result = await notifyMutation(
        () => changePassword(data),
        null,
        "Unable to change password. Please try again.",
      );
      if (generation !== getSessionGeneration()) return;

      clearSession();
      // Session cleanup dismisses old notifications, so show success afterward.
      notify.success(
        result.message || "Password changed successfully. Please log in again.",
      );
      return result;
    } finally {
      if (generation === getSessionGeneration()) set({ loading: false });
    }
  },

  setCompanyName: (company_name) => {
    set((state) => state.user ? { user: { ...state.user, company_name } } : {});
  },

  clearAuth: () => {
    advanceSessionGeneration();
    set({ user: null, loading: false, checkingAuth: false, authError: null });
  },
}));

export default authStore;
