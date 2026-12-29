import { useEffect } from "react";
import authStore from "../../auth/store/authStore";
import dashboardStore from "../stores/dashboardStore";
import DashboardHeader from "../components/DashboardHeader";
import DashboardContent from "../components/DashboardContent";

const Dashboard = () => {
  const user = authStore((state) => state.user);
  const { data, period, loading, error, setPeriod, getDashboard } =
    dashboardStore();

  useEffect(() => {
    getDashboard();
  }, [period, getDashboard]);

  return (
    <div className="min-w-0 space-y-6">
      <DashboardHeader
        name={user?.name || "User"}
        company={data?.company.name}
        period={period}
        onPeriodChange={setPeriod}
        onRefresh={getDashboard}
        loading={loading}
      />
      {error ? (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
        >
          {error}{" "}
          <button
            onClick={getDashboard}
            className="ml-2 font-semibold underline"
          >
            Retry
          </button>
        </div>
      ) : data ? (
        <>
          {loading && (
            <p role="status" className="text-sm text-slate-500">
              Refreshing dashboard...
            </p>
          )}
          <DashboardContent data={data} isAdmin={user?.role === "admin"} />
        </>
      ) : (
        <p
          role="status"
          className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500"
        >
          Loading dashboard...
        </p>
      )}
    </div>
  );
};

export default Dashboard;
