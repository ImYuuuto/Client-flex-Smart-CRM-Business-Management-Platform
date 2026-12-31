import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import StatsSkeleton from "../../../shared/skeletons/StatsSkeleton";
import Skeleton from "../../../shared/skeletons/Skeleton";
import SkeletonStatus from "../../../shared/skeletons/SkeletonStatus";
import { TimelineSkeleton } from "../../../shared/skeletons/ContentSkeletons";
import authStore from "../../auth/store/authStore";
import activityStore from "../stores/activityStore";
import ActivityStats from "../components/ActivityStats";
import ActivityFilters from "../components/ActivityFilters";
import ActivityTimeline from "../components/ActivityTimeline";
import ActivityModal from "../components/ActivityModal";
import {
  filterActivities,
  getActivityStats,
  initialActivityFilters,
} from "../utils/activityList";

export default function Activities() {
  const readOnly = authStore((state) => Boolean(state.user?.is_demo));
  const user = authStore((state) => state.user);
  const isAdmin = user?.role === "admin";
  const {
    activities,
    customers,
    authors,
    loading,
    hasLoaded,
    submitting,
    optionsLoading,
    error,
    optionsError,
    getActivities,
    getActivityOptions,
    createActivity,
    updateActivity,
    deleteActivity,
  } = activityStore();
  const initialLoading = !hasLoaded && !error;

  const [filters, setFilters] = useState(initialActivityFilters);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(null);

  useEffect(() => {
    getActivities();
    getActivityOptions();
  }, [getActivities, getActivityOptions]);

  const canModify = (activity) =>
    isAdmin || (user?.role === "employee" && activity.user_id === user.id);
  const canCreate = !optionsLoading && !optionsError && customers.length > 0;

  const filterCustomers = [
    ...new Map(
      [
        ...activities.map((activity) => ({
          id: activity.customer_id,
          first_name: activity.customer_name,
          last_name: "",
        })),
        ...customers,
      ].map((customer) => [customer.id, customer]),
    ).values(),
  ];
  const filterAuthors = isAdmin
    ? [
        ...new Map(
          [
            ...activities.map((activity) => ({
              id: activity.user_id,
              name: activity.author_name,
            })),
            ...authors,
          ].map((author) => [author.id, author]),
        ).values(),
      ]
    : [];
  const filteredActivities = filterActivities(activities, filters, isAdmin);
  const stats = getActivityStats(activities);

  const handleCreate = () => {
    if (!canCreate || submitting) return;
    setSelectedActivity(null);
    setIsModalOpen(true);
  };
  const handleEdit = (activity) => {
    if (!canModify(activity) || submitting) return;
    setSelectedActivity(activity);
    setIsModalOpen(true);
  };
  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedActivity(null);
  };
  const handleSubmit = async (data) => {
    const result = selectedActivity
      ? await updateActivity(selectedActivity.id, data)
      : await createActivity(data);
    if (result) handleClose();
  };
  const handleDelete = async (activity) => {
    if (
      !canModify(activity) ||
      submitting ||
      !window.confirm(`Delete "${activity.title}"?`)
    )
      return;
    try {
      await deleteActivity(activity.id);
    } catch {
      // The store already displays the error toast.
    }
  };

  return (
    <div className="min-w-0 space-y-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Activities</h1>
          <p className="mt-1 text-sm text-slate-500">
            Record and review completed customer interactions.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCreate}
          disabled={readOnly || !canCreate || submitting || loading || Boolean(error)}
          className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50"
        >
          <Plus size={18} /> Log Activity
        </button>
      </div>
      {optionsError && (
        <div
          role="alert"
          className="flex items-center justify-between rounded-lg bg-red-50 p-4 text-sm text-red-600"
        >
          <span>{optionsError}</span>
          <button
            onClick={getActivityOptions}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}
      {!optionsLoading &&
        !optionsError &&
        customers.length === 0 &&
        !loading && !initialLoading && (
          <div className="rounded-lg bg-amber-50 p-4 text-sm text-amber-700">
            You need an available customer before logging an activity.
          </div>
        )}

      {initialLoading ? (
        <StatsSkeleton
          count={5}
          variant="top"
          className="grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5"
        />
      ) : (
        !error && <ActivityStats stats={stats} />
      )}
      <ActivityFilters
        filters={filters}
        onChange={setFilters}
        customers={filterCustomers}
        authors={filterAuthors}
        isAdmin={isAdmin}
      />

      {loading && hasLoaded && (
        <p role="status" className="sr-only">Refreshing activities...</p>
      )}
      {initialLoading ? (
        <SkeletonStatus label="Loading activities..." className="space-y-4">
          <Skeleton className="h-4 w-28" />
          <TimelineSkeleton />
        </SkeletonStatus>
      ) : error ? (
        <div
          role="alert"
          className="rounded-xl bg-red-50 p-6 text-center text-red-600"
        >
          <p>{error}</p>
          <button
            onClick={getActivities}
            className="mt-2 font-medium underline"
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-500">
            {filteredActivities.length}{" "}
            {filteredActivities.length === 1 ? "activity" : "activities"} found
          </p>
          <ActivityTimeline
            activities={filteredActivities}
            canModify={canModify}
            submitting={loading || submitting}
            onEdit={handleEdit}
            onDelete={handleDelete}
            emptyMessage={
              activities.length
                ? "No activities match your filters."
                : "No activities yet."
            }
          />
        </>
      )}
      <ActivityModal
        isOpen={isModalOpen}
        onClose={handleClose}
        activity={selectedActivity}
        customers={customers}
        onSubmit={handleSubmit}
        loading={submitting}
      />
    </div>
  );
}
