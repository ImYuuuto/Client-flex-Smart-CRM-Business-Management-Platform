import {
  BriefcaseBusiness,
  Clock,
  TrendingUp,
  Trophy,
  TrendingDown,
  Target,
} from "lucide-react";

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 2,
  }).format(value);

export default function DealStats({ stats }) {
  const cards = [
    {
      label: "Total Deals",
      value: stats.total,
      icon: BriefcaseBusiness,
      color: "bg-sky-100 text-sky-600",
    },
    {
      label: "Open Deals",
      value: stats.open,
      icon: Clock,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Pipeline Value",
      value: formatCurrency(stats.pipelineValue),
      icon: TrendingUp,
      color: "bg-purple-100 text-purple-600",
    },
    {
      label: "Won Revenue",
      value: formatCurrency(stats.wonRevenue),
      icon: Trophy,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Lost Value",
      value: formatCurrency(stats.lostValue),
      icon: TrendingDown,
      color: "bg-red-100 text-red-600",
    },
    {
      label: "Win Rate",
      value: `${stats.winRate.toFixed(1)}%`,
      icon: Target,
      color: "bg-amber-100 text-amber-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className={`rounded-lg p-3 ${color}`}>
            <Icon size={24} />
          </div>

          <div>
            <p className="text-sm text-slate-500">{label}</p>
            <h3 className="mt-1 text-xl font-bold text-slate-900">{value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}
