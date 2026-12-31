import Skeleton from "../../../shared/skeletons/Skeleton";
import SkeletonStatus from "../../../shared/skeletons/SkeletonStatus";
import StatsSkeleton from "../../../shared/skeletons/StatsSkeleton";
import ChartSkeleton from "../../../shared/skeletons/ChartSkeleton";

function SummarySkeleton({ rows = 3 }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <Skeleton className="h-5 w-36" />
      <div className="mt-5 space-y-4">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="h-8 w-8 shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function DashboardSkeleton({ isAdmin, showHeader = false }) {
  return (
    <SkeletonStatus label="Loading dashboard..." className="min-w-0 space-y-6">
      {showHeader && (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-8 w-52 max-w-full" />
          </div>
          <Skeleton className="h-10 w-52 max-w-full" />
        </div>
      )}
      <StatsSkeleton count={4} variant="dashboard" className="gap-4 sm:grid-cols-2 xl:grid-cols-4" />
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-5 w-32 max-w-full" />)}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <ChartSkeleton />
        <ChartSkeleton donut />
        <ChartSkeleton />
        <SummarySkeleton rows={3} />
        <ChartSkeleton donut />
        <ChartSkeleton />
        <SummarySkeleton />
        <SummarySkeleton />
        {isAdmin && <SummarySkeleton rows={1} />}
        <SummarySkeleton rows={isAdmin ? 3 : 2} />
      </div>
    </SkeletonStatus>
  );
}
