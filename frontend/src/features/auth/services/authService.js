import { api } from "../../../api/api";

const login = async (data) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

export default { login };
