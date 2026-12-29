import { create } from "zustand";
import { login, register, getMe, logout } from "../services/authService";
import { advanceSessionGeneration, getSessionGeneration } from "../../../utils/sessionGeneration";

const authStore = create((set) => ({
  user: null,
  loading: false,
  checkingAuth: true,
  authError: null,

  login: async (data) => {
    const generation = advanceSessionGeneration();
    set({ loading: true, authError: null });
    try {
      const result = await login(data);
      if (!result?.success || !result.data?.id) throw new Error("Server temporarily unavailable");
      if (generation === getSessionGeneration()) {
        advanceSessionGeneration();
        set({ user: result.data, checkingAuth: false, loading: false });
      }
      return result;
    } finally {
      if (generation === getSessionGeneration()) set({ loading: false });
    }
  },

  register: async (data) => {
    set({ loading: true });
    try {
      const result = await register(data);
      if (!result?.success) throw new Error("Server temporarily unavailable");
      return result;
    } finally {
      set({ loading: false });
    }
  },

  checkAuth: async () => {
    const generation = getSessionGeneration();
    set({ checkingAuth: true, authError: null });
    try {
      const result = await getMe();
      if (!result?.success || !result.data?.id) throw new Error("Server temporarily unavailable");
      if (generation === getSessionGeneration()) set({ user: result.data });
    } catch (error) {
      if (generation !== getSessionGeneration()) return;
      if ([401, 403].includes(error.response?.status)) {
        const { default: clearSession } = await import("../../../utils/clearSession");
        if (generation === getSessionGeneration()) clearSession();
      } else {
        set({ authError: "The server is temporarily unavailable. It may be waking up. Please retry." });
      }
    } finally {
      if (generation === getSessionGeneration()) set({ checkingAuth: false });
    }
  },

  logout: async () => {
    set({ loading: true });
    try {
      const result = await logout();
      if (!result?.success) throw new Error("Server temporarily unavailable");
      advanceSessionGeneration();
      set({ user: null, authError: null });
    } finally {
      set({ loading: false });
    }
  },

  clearAuth: () => {
    advanceSessionGeneration();
    set({ user: null, loading: false, checkingAuth: false, authError: null });
  },
}));

export default authStore;
