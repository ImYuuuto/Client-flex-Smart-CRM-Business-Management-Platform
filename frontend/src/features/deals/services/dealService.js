import { api } from "../../../api/api";

const dealService = {
  getDeals: async () => {
    const response = await api.get("/deals");
    return response.data;
  },

  getDealById: async (id) => {
    const response = await api.get(`/deals/${id}`);
    return response.data;
  },

  getDealOptions: async () => {
    const response = await api.get("/deals/options");
    return response.data;
  },

  createDeal: async (data) => {
    const response = await api.post("/deals", data);
    return response.data;
  },

  updateDeal: async (id, data) => {
    const response = await api.put(`/deals/${id}`, data);
    return response.data;
  },

  updateDealStage: async (id, stage) => {
    const response = await api.patch(`/deals/${id}/stage`, {
      stage,
    });
    return response.data;
  },

  deleteDeal: async (id) => {
    const response = await api.delete(`/deals/${id}`);
    return response.data;
  },
};

export default dealService;
