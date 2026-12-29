import { api } from "../../../api/api";

const activityService = {
  getActivities: async () => (await api.get("/activities")).data,
  getActivityOptions: async () => (await api.get("/activities/options")).data,
  getActivityById: async (id) => (await api.get(`/activities/${id}`)).data,
  createActivity: async (data) => (await api.post("/activities", data)).data,
  updateActivity: async (id, data) => (await api.put(`/activities/${id}`, data)).data,
  deleteActivity: async (id) => (await api.delete(`/activities/${id}`)).data,
};

export default activityService;
