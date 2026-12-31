import Skeleton from "./Skeleton";
import SkeletonStatus from "./SkeletonStatus";
import CardSkeleton from "./CardSkeleton";

export function NotesSkeleton() {
  return (
    <SkeletonStatus label="Loading notes..." className="space-y-4">
      <Skeleton className="h-4 w-24" />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => <CardSkeleton key={i} />)}
      </div>
    </SkeletonStatus>
  );
}

export function TimelineSkeleton({ count = 3 }) {
  return (
    <div className="space-y-3">
      <Skeleton className="h-4 w-32" />
      <div className="relative ml-4 space-y-4 border-l-2 border-slate-200 pl-8">
        {Array.from({ length: count }, (_, i) => (
          <CardSkeleton key={i} variant="timeline" />
        ))}
      </div>
    </div>
  );
}

export function PipelineSkeleton({ columns }) {
  return (
    <SkeletonStatus label="Loading deals...">
      <div className="overflow-x-auto pb-4">
        <div className="flex min-w-max items-start gap-4">
          {Array.from({ length: columns }, (_, i) => (
            <div key={i} className="w-72 shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="flex items-center justify-between gap-2">
                <Skeleton className="h-7 w-24" />
                <Skeleton className="h-6 w-8 rounded-full" />
              </div>
              <Skeleton className="mb-4 mt-3 h-4 w-24" />
              <CardSkeleton variant="deal" />
            </div>
          ))}
        </div>
      </div>
    </SkeletonStatus>
  );
}
