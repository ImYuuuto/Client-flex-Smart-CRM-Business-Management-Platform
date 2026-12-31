import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Skeleton from "../../../../shared/skeletons/Skeleton";
import SkeletonStatus from "../../../../shared/skeletons/SkeletonStatus";
import StatsSkeleton from "../../../../shared/skeletons/StatsSkeleton";
import { TimelineSkeleton } from "../../../../shared/skeletons/ContentSkeletons";

export default function CustomerDetailsSkeleton() {
  return (
    <div className="min-w-0 space-y-4">
      <Link to="/customers" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-sky-700">
        <ArrowLeft size={17} /> Back to Customers
      </Link>
      <SkeletonStatus label="Loading customer details..." className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <Skeleton className="h-14 w-14 shrink-0 rounded-full" />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-8 w-48 max-w-full" />
              <Skeleton className="h-4 w-36 max-w-full" />
            </div>
          </div>
          <Skeleton className="h-10 w-36" />
        </div>
        <StatsSkeleton count={4} variant="top" className="grid-cols-2 gap-3 xl:grid-cols-4" />
        <div className="flex flex-wrap gap-1 border-b border-slate-200">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="px-3 py-3 sm:px-4"><Skeleton className="h-5 w-16" /></div>
          ))}
        </div>
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <Skeleton className="mb-4 h-5 w-44" />
          <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 10 }, (_, i) => (
              <div key={i} className="space-y-1">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-5 w-36 max-w-full" />
              </div>
            ))}
          </div>
        </section>
        <Skeleton className="h-5 w-32" />
        <TimelineSkeleton count={2} />
      </SkeletonStatus>
    </div>
  );
}
