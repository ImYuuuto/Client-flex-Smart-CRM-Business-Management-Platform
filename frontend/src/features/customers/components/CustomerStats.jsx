import { Users, UserPlus, Target, UserCheck } from "lucide-react";

const CustomerStats = ({ stats }) => {
  const cards = [
    {
      label: "Total Customers",
      value: stats.total,
      icon: Users,
      color: "text-slate-600",
      background: "bg-slate-100",
    },
    {
      label: "Leads",
      value: stats.leads,
      icon: UserPlus,
      color: "text-sky-600",
      background: "bg-sky-100",
    },
    {
      label: "Prospects",
      value: stats.prospects,
      icon: Target,
      color: "text-amber-600",
      background: "bg-amber-100",
    },
    {
      label: "Customers",
      value: stats.customers,
      icon: UserCheck,
      color: "text-green-600",
      background: "bg-green-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-white border border-slate-200 rounded-xl p-5 flex items-center gap-4"
        >
          <div className={`p-3 rounded-lg ${card.background}`}>
            <card.icon size={24} className={card.color} />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              {card.label}
            </p>

            <h3 className="text-2xl font-bold text-slate-900">
              {card.value}
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CustomerStats;