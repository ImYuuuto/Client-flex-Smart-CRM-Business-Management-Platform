import ActivityTimeline from "../../../activities/components/ActivityTimeline";

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleString([], {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "—";

export default function CustomerOverview({
  customer,
  activities,
  onViewActivities,
}) {
  const fields = [
    ["Full name", `${customer.first_name} ${customer.last_name}`],
    ["Company", customer.company],
    ["Email", customer.email],
    ["Phone", customer.phone],
    ["City", customer.city],
    ["Address", customer.address],
    ["Assigned to", customer.assigned_name || "Unassigned"],
    ["Status", customer.status],
    ["Created", formatDate(customer.created_at)],
    ["Updated", formatDate(customer.updated_at)],
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="mb-4 font-semibold text-slate-900">
          Customer information
        </h2>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 xl:grid-cols-3">
          {fields.map(([label, value]) => (
            <div key={label} className="min-w-0">
              <dt className="text-xs font-medium text-slate-500">{label}</dt>
              <dd
                className={`mt-1 whitespace-pre-wrap wrap-break-word text-sm text-slate-900 ${label === "Status" ? "capitalize" : ""}`}
              >
                {value || "—"}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold text-slate-900">Recent activities</h2>
          <button
            type="button"
            onClick={onViewActivities}
            className="text-sm font-medium text-sky-700 hover:underline"
          >
            View all activities
          </button>
        </div>
        <ActivityTimeline
          activities={activities.slice(0, 3)}
          emptyMessage="No recent activities."
        />
      </section>
    </div>
  );
}
