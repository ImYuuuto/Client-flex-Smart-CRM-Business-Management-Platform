import { Link } from "react-router-dom";
import { Users, ClipboardList, BriefcaseBusiness, StickyNote, History, UserRound } from "lucide-react";

const QuickActions = ({ isAdmin }) => {
  const actions = [
    ["Customers", "/customers", Users],
    ["Tasks", "/tasks", ClipboardList],
    ["Deals", "/deals", BriefcaseBusiness],
    ["Notes", "/notes", StickyNote],
    ["Activities", "/activities", History],
    ...(isAdmin ? [["Employees", "/employees", UserRound]] : []),
  ];
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-semibold text-slate-900">Quick actions</h2>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {actions.map(([name, path, Icon]) => (
          <Link key={path} to={path} className="flex items-center gap-2 rounded-lg border border-slate-200 p-3 text-sm font-medium text-slate-700 hover:border-sky-300 hover:bg-sky-50">
            <Icon size={18} className="shrink-0 text-sky-600" /> {name}
          </Link>
        ))}
      </div>
    </section>
  );
};

export default QuickActions;
