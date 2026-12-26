import { create } from "zustand";
import { login, register, getMe, logout } from "../services/authService";

const authStore = create((set) => ({
  user: null,
  loading: false,
  checkingAuth: true,

  //LOGIN A USER
  login: async (data) => {
    set({ loading: true });

    try {
      const result = await login(data);

      set({
        user: result.data,
        loading: false,
      });
      return result;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  // REGISTER A COMPANY
  register: async (data) => {
    set({ loading: true });

    try {
      const result = await register(data);

      return result;
    } catch (error) {
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  // GET ME
  checkAuth: async () => {
    set({ checkingAuth: true });

    try {
      const result = await getMe();

      set({
        user: result.data,
      });
    } catch (error) {
      set({ user: null });
    } finally {
      set({ checkingAuth: false });
    }
  },

  //LOG OUT
  logout: async () => {
    set({ loading: true });

    try {
      await logout();

      set({ user: null });
    } catch (error) {
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  clearAuth: () => {
    set({
      user: null,
      loading: false,
      checkingAuth: false,
    });
  },
}));

export default authStore;
