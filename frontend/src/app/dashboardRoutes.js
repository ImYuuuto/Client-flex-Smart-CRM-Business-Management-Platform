import { lazy } from "react";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  UsersRound,
  BriefcaseBusiness,
  StickyNote,
  History,
  Settings,
} from "lucide-react";
import Tasks from "../features/tasks/pages/Tasks";
import Customers from "../features/customers/pages/Customers";
import CustomerDetails from "../features/customers/pages/CustomerDetails";
import Employees from "../features/employees/pages/Employees";
import Deals from "../features/deals/pages/Deals";
import Notes from "../features/notes/pages/Notes";
import Activities from "../features/activities/pages/Activities";
import Security from "../features/settings/pages/Security";
import Company from "../features/settings/pages/Company";
import { SettingsIndex } from "../features/settings/components/SettingsLayout";

const Dashboard = lazy(() => import("../features/dashboard/pages/Dashboard"));

// Icons identify sidebar entries; parent identifies nested breadcrumbs.
// Routes without a roles restriction are available to both workspace roles.
export const dashboardRoutes = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard, Component: Dashboard },
  { path: "/tasks", label: "Tasks", icon: ClipboardList, Component: Tasks },
  { path: "/deals", label: "Deals", icon: BriefcaseBusiness, Component: Deals },
  { path: "/customers", label: "Customers", icon: Users, Component: Customers },
  { path: "/customers/:id", label: "Customer details", parent: "/customers", Component: CustomerDetails },
  { path: "/notes", label: "Notes", icon: StickyNote, Component: Notes },
  { path: "/activities", label: "Activities", icon: History, Component: Activities },
  { path: "/employees", label: "Employees", icon: UsersRound, roles: ["admin"], Component: Employees },
  { path: "/settings", label: "Settings", icon: Settings, Component: SettingsIndex },
  { path: "/settings/security", label: "Security", parent: "/settings", Component: Security },
  { path: "/settings/company", label: "Company", parent: "/settings", roles: ["admin"], Component: Company },
];
