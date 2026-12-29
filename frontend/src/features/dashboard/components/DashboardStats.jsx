import { Users, ClipboardList, BriefcaseBusiness, TrendingUp } from "lucide-react";
import { currency, PERIOD_LABELS } from "../utils/dashboardFormat";

const DashboardStats = ({ data }) => {
  const { customers, tasks, deals, period } = data;
  const cards = [
    { title: "Total customers", value: customers.total, detail: `${customers.newCount} new · ${PERIOD_LABELS[period]}`, icon: Users },
    { title: "Pending tasks", value: tasks.pending, detail: `${tasks.overdue} overdue`, icon: ClipboardList },
    { title: "Open pipeline value", value: currency(deals.pipelineValue), detail: `${deals.open} open deals`, icon: BriefcaseBusiness },
    { title: "Won deal value", value: currency(deals.wonValue), detail: `${deals.winRate}% win rate · ${PERIOD_LABELS[period]}`, icon: TrendingUp },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ title, value, detail, icon: Icon }) => (
        <article key={title} className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2 text-sm font-medium text-slate-600">
            {title}<Icon size={21} className="shrink-0 text-sky-600" />
          </div>
          <p className="mt-3 break-words text-2xl font-bold text-slate-900">{value}</p>
          <p className="mt-2 text-xs text-slate-500">{detail}</p>
        </article>
      ))}
    </div>
  );
};

export default DashboardStats;
