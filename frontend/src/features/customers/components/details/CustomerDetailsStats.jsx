import { ClipboardList, BriefcaseBusiness, StickyNote, History } from "lucide-react";

const items = [
  { key: "tasks", label: "Tasks", icon: ClipboardList },
  { key: "deals", label: "Deals", icon: BriefcaseBusiness },
  { key: "notes", label: "Notes", icon: StickyNote },
  { key: "activities", label: "Activities", icon: History },
];

export default function CustomerDetailsStats({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {items.map(({ key, label, icon: Icon }) => (
        <div key={key} className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-2 inline-flex rounded-lg bg-sky-100 p-2 text-sky-700"><Icon size={19} /></div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">{stats[key]}</p>
        </div>
      ))}
    </div>
  );
}
