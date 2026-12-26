import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL;

export const api = axios.create({
  baseURL: apiUrl,
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const status = error.response?.status;
    const url = error.config?.url || "";

    const isAuthRequest = [
      "/auth/login",
      "/auth/register",
      "/auth/logout",
      "/auth/me",
    ].some((path) => url.split("?")[0].endsWith(path));

    if (status === 401 && !isAuthRequest) {
      const { default: clearSession } = await import("../utils/clearSession");

      clearSession();
    }

    return Promise.reject(error);
  },
);
