import { Navigate, NavLink } from "react-router-dom";
import { Building2, ShieldCheck } from "lucide-react";
import authStore from "../../auth/store/authStore";

const sections = [
  { label: "Security", path: "/settings/security", icon: ShieldCheck },
  { label: "Company", path: "/settings/company", icon: Building2, adminOnly: true },
];

export function SettingsIndex() {
  return <Navigate to="/settings/security" replace />;
}

export default function SettingsLayout({ children }) {
  const isAdmin = authStore((state) => state.user?.role === "admin");
  return (
    <div className="min-w-0 space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your account settings.
        </p>
      </header>
      <div className="flex min-w-0 flex-col gap-4 lg:flex-row lg:items-start">
        <nav
          aria-label="Settings sections"
          className="shrink-0 rounded-xl border border-slate-200 bg-white p-2 lg:w-52"
        >
          {sections.filter((section) => !section.adminOnly || isAdmin).map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium ${isActive ? "bg-sky-100 text-sky-700" : "text-slate-600 hover:bg-slate-50"}`
              }
            >
              <Icon size={18} aria-hidden="true" /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
