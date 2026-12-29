import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  LogOut,
  UserRound,
  Users,
  UsersRound,
  BriefcaseBusiness,
  StickyNote,
  History,
} from "lucide-react";
import Logo from "./Logo";

const Sidebar = ({ user, onLogout }) => {
  const links = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard, roles: ["admin", "employee"] },
    {
      label: "Tasks",
      path: "/tasks",
      icon: ClipboardList,
      roles: ["admin", "employee"],
    },
    {
      label: "Deals",
      path: "/deals",
      icon: BriefcaseBusiness,
      roles: ["admin", "employee"],
    },
    {
      label: "Customers",
      path: "/customers",
      icon: Users,
      roles: ["admin", "employee"],
    },
    {
      label: "Notes",
      path: "/notes",
      icon: StickyNote,
      roles: ["admin", "employee"],
    },
    {
      label: "Activities",
      path: "/activities",
      icon: History,
      roles: ["admin", "employee"],
    },
    {
      label: "Employees",
      path: "/employees",
      icon: UsersRound,
      roles: ["admin"],
    },
  ];

  const visibleLinks = links.filter((link) => link.roles.includes(user?.role));

  return (
    <aside className="sticky top-0 flex h-dvh w-16 md:w-56 lg:w-64 shrink-0 flex-col bg-slate-950 text-slate-200">
      {/* Logo */}
      <div className="flex items-center justify-center px-2 py-5 md:px-4 border-b border-slate-800">
        <Logo variant="dark" className="hidden w-48 md:block" />
        <Logo variant="icon" className="w-9 md:hidden" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-6 md:px-4">
        <p className="mb-3 hidden px-3 text-xs md:block font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </p>

        <ul className="space-y-2">
          {visibleLinks.map(({ label, path, icon: Icon }) => (
            <li key={path}>
              <NavLink
                to={path}
                aria-label={label}
                title={label}
                className={({ isActive }) =>
                  `flex items-center justify-center gap-3 rounded-lg px-2 py-3 md:justify-start md:px-4 text-sm font-medium transition ${
                    isActive
                      ? "bg-sky-300 text-slate-950"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <Icon size={20} className="shrink-0" />
                <span className="hidden md:inline">{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* User information */}
      <div className="space-y-4 border-t border-slate-800 p-2 md:p-4">
        <div className="hidden items-center gap-3 px-2 md:flex">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-800">
            <UserRound size={20} />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {user?.name || "User"}
            </p>

            <p className="text-xs capitalize text-slate-400">{user?.role}</p>
          </div>
        </div>

        <button
          onClick={onLogout}
          aria-label="Logout"
          title="Logout"
          className="flex w-full items-center justify-center gap-3 rounded-lg px-2 py-3 md:justify-start md:px-4 text-sm font-medium text-rose-300 transition hover:bg-rose-300/10"
        >
          <LogOut size={20} />
          <span className="hidden md:inline">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
