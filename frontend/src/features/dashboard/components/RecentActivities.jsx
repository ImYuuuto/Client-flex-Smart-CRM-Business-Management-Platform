import { Link } from "react-router-dom";
import { ACTIVITY_TYPES } from "../../activities/constants/activityTypes";

const RecentActivities = ({ activities }) => (
  <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="font-semibold text-slate-900">Recent activities</h2>
      <Link to="/activities" className="text-sm font-medium text-sky-700 hover:underline">View all</Link>
    </div>
    {!activities.length ? <p className="mt-5 text-sm text-slate-500">No recent activities.</p> : (
      <ul className="mt-2 divide-y divide-slate-100">
        {activities.map((activity) => {
          const { icon: Icon, color, singular } = ACTIVITY_TYPES.find(({ value }) => value === activity.type);
          return (
            <li key={activity.id} className="flex items-start gap-3 py-3">
              <span className={`rounded-lg p-2 ${color}`}><Icon size={17} /></span>
              <div className="min-w-0 flex-1">
                <p className="break-words text-sm font-medium text-slate-900">{activity.title}</p>
                <Link to={`/customers/${activity.customer_id}`} className="break-words text-xs text-sky-700 hover:underline">{activity.customer_name}</Link>
                <p className="break-words text-xs text-slate-500">{singular} · {activity.author_name} · {new Date(activity.activity_date).toLocaleString("en-MA", { dateStyle: "medium", timeStyle: "short" })}</p>
              </div>
            </li>
          );
        })}
      </ul>
    )}
  </section>
);

export default RecentActivities;
