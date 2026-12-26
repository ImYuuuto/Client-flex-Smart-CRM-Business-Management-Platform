import { create } from "zustand";
import employeeService from "../services/employeeService";

let generation = 0;

const initialState = {
  employees: [],
  loading: false,
  submitting: false,
  error: null,
};

const employeeStore = create((set) => ({
  ...initialState,

  // Fetch employees
  getEmployees: async () => {
    const currentGeneration = generation;

    set({ loading: true, error: null });

    try {
      const result = await employeeService.getEmployees();

      if (currentGeneration !== generation) return;

      set({ employees: result.data });
    } catch (error) {
      if (currentGeneration !== generation) return;

      set({
        error: error.response?.data?.message || "Failed to fetch employees",
      });
    } finally {
      if (currentGeneration === generation) {
        set({ loading: false });
      }
    }
  },
  //Create employee
  createEmployee: async (data) => {
    const currentGeneration = generation;

    set({ submitting: true });

    try {
      const result = await employeeService.createEmployee(data);

      if (currentGeneration !== generation) return;

      set((state) => ({
        employees: [result.data, ...state.employees],
      }));

      return result;
    } finally {
      if (currentGeneration === generation) {
        set({ submitting: false });
      }
    }
  },
  //Update employee
  updateEmployee: async (id, data) => {
    const currentGeneration = generation;

    set({ submitting: true });

    try {
      const result = await employeeService.updateEmployee(id, data);

      if (currentGeneration !== generation) return;

      set((state) => ({
        employees: state.employees.map((employee) =>
          employee.id === id ? result.data : employee,
        ),
      }));

      return result;
    } finally {
      if (currentGeneration === generation) {
        set({ submitting: false });
      }
    }
  },
  //Activate or deactivate employee
  updateEmployeeStatus: async (id, isActive) => {
    const currentGeneration = generation;

    set({ submitting: true });

    try {
      const result = await employeeService.updateEmployeeStatus(id, isActive);

      if (currentGeneration !== generation) return;

      set((state) => ({
        employees: state.employees.map((employee) =>
          employee.id === id ? result.data : employee,
        ),
      }));

      return result;
    } finally {
      if (currentGeneration === generation) {
        set({ submitting: false });
      }
    }
  },
  //Reset employee password
  resetEmployeePassword: async (id, password) => {
    const currentGeneration = generation;

    set({ submitting: true });

    try {
      const result = await employeeService.resetEmployeePassword(id, password);

      if (currentGeneration !== generation) return;

      return result;
    } finally {
      if (currentGeneration === generation) {
        set({ submitting: false });
      }
    }
  },
  //Clear employee state
  clearEmployees: () => {
    generation++;
    set(initialState);
  },
}));

export default employeeStore;
