import { localDateKey } from "./activityDates.js";

export const initialActivityFilters = {
  search: "",
  type: "",
  customer_id: "",
  startDate: "",
  endDate: "",
  user_id: "",
};

export const sortActivities = (activities) =>
  [...activities].sort(
    (a, b) =>
      Date.parse(b.activity_date) - Date.parse(a.activity_date) || b.id - a.id,
  );

export const filterActivities = (activities, filters, isAdmin) => {
  const search = filters.search.trim().toLowerCase();
  return activities.filter((activity) => {
    const day = localDateKey(new Date(activity.activity_date));
    return (
      [activity.title, activity.description, activity.customer_name].some(
        (value) => (value ?? "").toLowerCase().includes(search),
      ) &&
      (!filters.type || activity.type === filters.type) &&
      (!filters.customer_id ||
        String(activity.customer_id) === filters.customer_id) &&
      (!filters.startDate || day >= filters.startDate) &&
      (!filters.endDate || day <= filters.endDate) &&
      (!isAdmin ||
        !filters.user_id ||
        String(activity.user_id) === filters.user_id)
    );
  });
};

export const getActivityStats = (activities) => {
  const stats = {
    total: activities.length,
    call: 0,
    email: 0,
    meeting: 0,
    other: 0,
  };
  activities.forEach((activity) => {
    stats[activity.type]++;
  });
  return stats;
};

export const groupActivitiesByDate = (activities) => {
  const groups = new Map();
  for (const activity of sortActivities(activities)) {
    const day = localDateKey(new Date(activity.activity_date));
    if (!groups.has(day)) groups.set(day, []);
    groups.get(day).push(activity);
  }
  return [...groups].map(([date, items]) => ({ date, activities: items }));
};
