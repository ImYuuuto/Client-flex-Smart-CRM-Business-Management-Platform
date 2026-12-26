import { api } from "../../../api/api";

const employeeService = {
  getEmployees: async () => {
    const response = await api.get("/employees");
    return response.data;
  },

  getEmployeeById: async (id) => {
    const response = await api.get(`/employees/${id}`);
    return response.data;
  },

  createEmployee: async (data) => {
    const response = await api.post("/employees", data);
    return response.data;
  },

  updateEmployee: async (id, data) => {
    const response = await api.put(`/employees/${id}`, data);
    return response.data;
  },

  updateEmployeeStatus: async (id, is_active) => {
    const response = await api.patch(`/employees/${id}/status`, {
      is_active,
    });

    return response.data;
  },

  resetEmployeePassword: async (id, password) => {
    const response = await api.patch(`/employees/${id}/password`, {
      password,
    });

    return response.data;
  },
};

export default employeeService;
