import authStore from "../features/auth/store/authStore";
import customerStore from "../features/customers/stores/customerStore";
import dealStore from "../features/deals/stores/dealStore";
import noteStore from "../features/notes/stores/noteStore";
import employeeStore from "../features/employees/stores/employeeStore";
import taskStore from "../features/tasks/stores/taskStore";

const clearSession = () => {
  taskStore.getState().clearTasks();
  customerStore.getState().clearCustomers();
  employeeStore.getState().clearEmployees();
  authStore.getState().clearAuth();
  dealStore.getState().clearDeals();
  noteStore.getState().clearNotes();
};

export default clearSession;
