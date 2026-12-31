import Skeleton from "./Skeleton";

export default function StatsSkeleton({ count, className, variant = "inline" }) {
  const inline = variant === "inline";
  const top = variant === "top";
  const dashboard = variant === "dashboard";
  return (
    <div aria-hidden="true" className={`grid ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className={`min-w-0 rounded-xl border border-slate-200 bg-white shadow-sm ${inline ? "flex items-center gap-4 p-5" : dashboard || top ? "p-4" : "p-5"}`}>
          {inline || variant === "stack" ? (
            <Skeleton className={`h-11 w-11 shrink-0 ${inline ? "" : "mb-4"}`} />
          ) : top ? (
            <Skeleton className="mb-3 h-9 w-9" />
          ) : (
            <div className="flex items-center justify-between gap-2">
              <Skeleton className="h-4 w-28 max-w-full" />
              <Skeleton className={dashboard ? "h-5 w-5 shrink-0" : "h-10 w-10 shrink-0"} />
            </div>
          )}
          <div className="min-w-0 flex-1">
            {(inline || top || variant === "stack") && <Skeleton className="h-4 w-28 max-w-full" />}
            <Skeleton className={`h-7 w-16 max-w-full ${inline || top || variant === "stack" ? "mt-1" : "mt-3"}`} />
            {dashboard && <Skeleton className="mt-2 h-3 w-24 max-w-full" />}
          </div>
        </div>
      ))}
    </div>
  );
}
