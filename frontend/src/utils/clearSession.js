import authStore from "../features/auth/store/authStore";
import customerStore from "../features/customers/stores/customerStore";
import dealStore from "../features/deals/stores/dealStore";
import employeeStore from "../features/employees/stores/employeeStore";
import taskStore from "../features/tasks/stores/taskStore";

const clearSession = () => {
  taskStore.getState().clearTasks();
  customerStore.getState().clearCustomers();
  employeeStore.getState().clearEmployees();
  authStore.getState().clearAuth();
  dealStore.getState().clearDeals();
};

export default clearSession;
