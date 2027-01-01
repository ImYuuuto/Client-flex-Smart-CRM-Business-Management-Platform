import { api } from "../../../api/api";

// LOG IN
export const login = async (data) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

// REGISTER
export const register = async (data) => {
  const response = await api.post("/auth/register", data);
  return response.data;
};

//GET ME
export const getMe = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};

// LOG OUT
export const logout = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};

export const changePassword = async (data) => {
  const response = await api.patch("/auth/password", data);
  return response.data;
};
