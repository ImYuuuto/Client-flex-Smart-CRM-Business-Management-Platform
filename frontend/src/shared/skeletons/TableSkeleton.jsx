import Skeleton from "./Skeleton";
import SkeletonStatus from "./SkeletonStatus";

export default function TableSkeleton({ columns = 6, rows = 5, label }) {
  return (
    <SkeletonStatus label={label}>
      <div aria-hidden="true" className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              {Array.from({ length: columns }, (_, i) => (
                <th key={i} className="px-5 py-4"><Skeleton className="h-4 w-20" /></th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {Array.from({ length: rows }, (_, row) => (
              <tr key={row}>
                {Array.from({ length: columns }, (_, col) => (
                  <td key={col} className="px-5 py-4">
                    <Skeleton className={col === 0 ? "h-5 w-32" : "h-5 w-20"} />
                    {col === 0 && <Skeleton className="mt-2 h-3 w-24" />}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SkeletonStatus>
  );
}
