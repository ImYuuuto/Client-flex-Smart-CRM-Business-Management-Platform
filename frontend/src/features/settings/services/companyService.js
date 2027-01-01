import { api } from "../../../api/api";

const companyService = {
  getCompanySettings: async () => (await api.get("/company/settings")).data,
  updateCompanySettings: async (data) =>
    (await api.put("/company/settings", data)).data,
};

export default companyService;
