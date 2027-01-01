import dashboardStore from "../features/dashboard/stores/dashboardStore";
import authStore from "../features/auth/store/authStore";
import customerStore from "../features/customers/stores/customerStore";
import customerDetailsStore from "../features/customers/stores/customerDetailsStore";
import dealStore from "../features/deals/stores/dealStore";
import noteStore from "../features/notes/stores/noteStore";
import activityStore from "../features/activities/stores/activityStore";
import employeeStore from "../features/employees/stores/employeeStore";
import taskStore from "../features/tasks/stores/taskStore";
import companyStore from "../features/settings/stores/companyStore";
import { notify } from "./notifications";

const clearSession = () => {
  notify.dismiss();
  dashboardStore.getState().clearDashboard();
  taskStore.getState().clearTasks();
  customerStore.getState().clearCustomers();
  customerDetailsStore.getState().clearDetails();
  employeeStore.getState().clearEmployees();
  authStore.getState().clearAuth();
  dealStore.getState().clearDeals();
  noteStore.getState().clearNotes();
  activityStore.getState().clearActivities();
  companyStore.getState().clearCompany();
};

export default clearSession;
