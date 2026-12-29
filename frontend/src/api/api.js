import axios from "axios";
import { getSessionGeneration } from "../utils/sessionGeneration";

const apiUrl = import.meta.env.VITE_API_URL || "/api";

export const api = axios.create({
  baseURL: apiUrl,
  withCredentials: true,
  timeout: 90000,
});

api.interceptors.request.use((config) => {
  config.sessionGeneration = getSessionGeneration();
  return config;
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

    if (status === 401 && !isAuthRequest && error.config?.sessionGeneration === getSessionGeneration()) {
      const { default: clearSession } = await import("../utils/clearSession");

      if (error.config?.sessionGeneration === getSessionGeneration()) clearSession();
    }

    return Promise.reject(error);
  },
);
