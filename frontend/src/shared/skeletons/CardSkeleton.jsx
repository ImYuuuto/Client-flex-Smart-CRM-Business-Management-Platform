import Skeleton from "./Skeleton";

export default function CardSkeleton({ variant = "note" }) {
  const deal = variant === "deal";
  const timeline = variant === "timeline";
  return (
    <div className={`relative min-w-0 rounded-xl border border-slate-200 bg-white shadow-sm ${deal || timeline ? "p-4" : "p-5"}`}>
      {timeline && <Skeleton className="absolute -left-12 top-4 h-9 w-9 rounded-full ring-4 ring-stone-50" />}
      {timeline && <Skeleton className="mb-2 h-6 w-16" />}
      <div className="flex items-center justify-between gap-2">
        <Skeleton className="h-5 w-40 max-w-full" />
        <Skeleton className="h-5 w-12 shrink-0" />
      </div>
      {deal ? <Skeleton className="mt-2 h-7 w-24" /> : (
        <div className="mb-5 mt-3 space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      )}
      <div className={`mt-4 gap-2 ${timeline ? "flex flex-wrap border-t border-slate-100 pt-3" : "space-y-2"} ${!deal && !timeline ? "border-t border-slate-100 pt-4" : ""}`}>
        {Array.from({ length: 3 }, (_, i) => (
          <Skeleton key={i} className="h-4 w-28 max-w-full" />
        ))}
      </div>
      {deal && <Skeleton className="mt-4 h-9 w-full" />}
    </div>
  );
}
