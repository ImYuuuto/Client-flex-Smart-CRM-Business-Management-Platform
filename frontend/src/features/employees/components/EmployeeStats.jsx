import { Users, UserCheck, UserX } from "lucide-react";

const EmployeeStats = ({ stats }) => {
  const cards = [
    {
      label: "Total Employees",
      value: stats.total,
      icon: Users,
      color: "text-sky-600 bg-sky-100",
    },
    {
      label: "Active Employees",
      value: stats.active,
      icon: UserCheck,
      color: "text-green-600 bg-green-100",
    },
    {
      label: "Inactive Employees",
      value: stats.inactive,
      icon: UserX,
      color: "text-red-600 bg-red-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="rounded-xl border border-slate-200 bg-white p-5"
        >
          <div
            className={`mb-4 flex h-11 w-11 items-center
              justify-center rounded-lg ${color}`}
          >
            <Icon size={22} />
          </div>

          <p className="text-sm text-slate-500">{label}</p>

          <h3 className="mt-1 text-2xl font-bold text-slate-900">{value}</h3>
        </div>
      ))}
    </div>
  );
};

export default EmployeeStats;
