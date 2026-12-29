import { History } from "lucide-react";
import { ACTIVITY_TYPES } from "../constants/activityTypes";

export default function ActivityStats({ stats }) {
  const cards = [
    { value: "total", label: "Total activities", icon: History, color: "bg-slate-100 text-slate-700" },
    ...ACTIVITY_TYPES,
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
      {cards.map(({ value, label, icon: Icon, color }) => (
        <div key={value} className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className={`mb-3 inline-flex rounded-lg p-2 ${color}`}><Icon size={19} /></div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">{stats[value]}</p>
        </div>
      ))}
    </div>
  );
}
