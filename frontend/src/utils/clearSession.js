import authStore from "../features/auth/store/authStore";
import customerStore from "../features/customers/stores/customerStore";
import employeeStore from "../features/employees/stores/employeeStore";
import taskStore from "../features/tasks/stores/taskStore";

const clearSession = () => {
  taskStore.getState().clearTasks();
  customerStore.getState().clearCustomers();
  employeeStore.getState().clearEmployees();
  authStore.getState().clearAuth();
};

export default clearSession;
