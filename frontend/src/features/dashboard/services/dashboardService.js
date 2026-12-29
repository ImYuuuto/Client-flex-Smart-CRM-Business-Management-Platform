import { api } from "../../../api/api";

const dashboardService = {
  getDashboard: async (period) =>
    (await api.get("/dashboard", { params: { period } })).data,
};

export default dashboardService;
