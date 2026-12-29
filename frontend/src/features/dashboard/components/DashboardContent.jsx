import DashboardStats from "./DashboardStats";
import CustomerGrowthChart from "./CustomerGrowthChart";
import CustomerStatusChart from "./CustomerStatusChart";
import DealPipelineChart from "./DealPipelineChart";
import ActivityDistributionChart from "./ActivityDistributionChart";
import ActivityTrendChart from "./ActivityTrendChart";
import TaskSummary from "./TaskSummary";
import UpcomingTasks from "./UpcomingTasks";
import RecentActivities from "./RecentActivities";
import EmployeeSummary from "./EmployeeSummary";
import QuickActions from "./QuickActions";
import { PERIOD_LABELS } from "../utils/dashboardFormat";

const DashboardContent = ({ data, isAdmin }) => {
  const { customers, tasks, deals, notes, activities, employees, period } = data;
  return (
    <>
      <DashboardStats data={data} />
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600 sm:grid-cols-2 xl:grid-cols-4">
        <p><strong className="text-slate-900">{deals.total}</strong> total deals</p>
        <p><strong className="text-slate-900">{deals.won}</strong> won · <strong className="text-slate-900">{deals.lost}</strong> lost</p>
        <p><strong className="text-slate-900">{notes.total}</strong> total notes</p>
        <p><strong className="text-slate-900">{activities.total}</strong> total activities · {activities.periodCount} ({PERIOD_LABELS[period]})</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <CustomerGrowthChart data={customers.trend} period={period} />
        <CustomerStatusChart data={customers.statuses} />
        <DealPipelineChart data={deals.stages} />
        <TaskSummary tasks={tasks} />
        <ActivityDistributionChart data={activities.types} period={period} />
        <ActivityTrendChart data={activities.trend} period={period} />
        <UpcomingTasks tasks={tasks.upcoming} />
        <RecentActivities activities={activities.recent} />
        {isAdmin && employees && <EmployeeSummary employees={employees} />}
        <QuickActions isAdmin={isAdmin} />
      </div>
    </>
  );
};

export default DashboardContent;
