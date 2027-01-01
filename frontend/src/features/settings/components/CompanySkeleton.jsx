import Skeleton from "../../../shared/skeletons/Skeleton";
import SkeletonStatus from "../../../shared/skeletons/SkeletonStatus";

export default function CompanySkeleton() {
  return (
    <SkeletonStatus label="Loading company settings..." className="w-full max-w-2xl space-y-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex items-center gap-3">
        <Skeleton className="h-11 w-11 shrink-0" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-5 w-44 max-w-full" />
          <Skeleton className="h-4 w-56 max-w-full" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full" />
          </div>
        ))}
        <div className="space-y-2 sm:col-span-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
      <div className="flex gap-3">
        <Skeleton className="h-10 w-32 max-w-full" />
        <Skeleton className="h-10 w-20" />
      </div>
    </SkeletonStatus>
  );
}
