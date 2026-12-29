import { NavLink } from "react-router-dom";
import {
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
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col bg-slate-950 text-slate-200">
      {/* Logo */}
      <div className="flex items-center justify-center px-4 py-5 border-b border-slate-800">
        <Logo variant="dark" className="w-48" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-6">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </p>

        <ul className="space-y-2">
          {visibleLinks.map(({ label, path, icon: Icon }) => (
            <li key={path}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-sky-300 text-slate-950"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <Icon size={20} />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* User information */}
      <div className="space-y-4 border-t border-slate-800 p-4">
        <div className="flex items-center gap-3 px-2">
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
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-rose-300 transition hover:bg-rose-300/10"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
