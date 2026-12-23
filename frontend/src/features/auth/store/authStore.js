import { create } from "zustand";
import authService from "../services/authService";

const authStore = create((set) => ({
  user: null,
  loading: false,
  login: async (data) => {
    set({ loading: true });

    try {
      const result = await authService.login(data);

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
}));

export default authStore;
