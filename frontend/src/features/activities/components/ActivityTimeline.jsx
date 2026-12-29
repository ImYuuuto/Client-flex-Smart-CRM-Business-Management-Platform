import { History } from "lucide-react";
import ActivityCard from "./ActivityCard";
import { groupActivitiesByDate } from "../utils/activityList";

export default function ActivityTimeline({
  activities, canModify = () => false, submitting = false, onEdit, onDelete,
  emptyMessage = "No activities yet.",
}) {
  const groups = groupActivitiesByDate(activities);

  if (!groups.length) return (
    <div className="rounded-xl border border-slate-200 bg-white py-16 text-center text-slate-500">
      <History size={32} className="mx-auto mb-3 text-slate-400" />
      {emptyMessage}
    </div>
  );

  return (
    <div className="space-y-7">
      {groups.map((group) => (
        <section key={group.date}>
          <h2 className="mb-3 text-sm font-semibold text-slate-700">
            <time dateTime={group.date}>{new Date(group.date + "T12:00:00").toLocaleDateString([], { dateStyle: "long" })}</time>
          </h2>
          <div className="relative ml-4 space-y-4 border-l-2 border-slate-200 pl-8">
            {group.activities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} canModify={canModify(activity)}
                submitting={submitting} onEdit={onEdit} onDelete={onDelete} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
