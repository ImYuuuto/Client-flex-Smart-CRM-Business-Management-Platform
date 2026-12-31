import Skeleton from "./Skeleton";

export default function ChartSkeleton({ donut = false }) {
  return (
    <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <Skeleton className="h-5 w-40 max-w-full" />
      <Skeleton className="mt-1 h-3 w-28" />
      <div className="mt-4 flex h-64 items-center justify-center gap-4">
        {donut ? (
          <div className="flex flex-col items-center gap-4">
            <div aria-hidden="true" className="h-40 w-40 rounded-full border-[30px] border-slate-200 motion-safe:animate-pulse" />
            <Skeleton className="h-4 w-40" />
          </div>
        ) : (
          <div className="flex h-full w-full items-end justify-around gap-3 border-b border-l border-slate-200 px-4 pt-5">
            {["h-1/3", "h-2/3", "h-1/2", "h-3/4", "h-2/5", "h-4/5"].map((height) => (
              <Skeleton key={height} className={`w-full max-w-12 ${height}`} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
