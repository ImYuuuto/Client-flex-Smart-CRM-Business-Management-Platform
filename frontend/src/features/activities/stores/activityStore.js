import { create } from "zustand";
import { notifyMutation } from "../../../utils/notifications";
import activityService from "../services/activityService.js";
import { sortActivities } from "../utils/activityList.js";

let generation = 0;
let listVersion = 0;
let optionsVersion = 0;

const initialState = {
  activities: [], customers: [], authors: [],
  hasLoaded: false,
  loading: false, optionsLoading: false, submitting: false,
  error: null, optionsError: null,
};

const activityStore = create((set, get) => {
  const mutate = async (request, apply) => {
    if (get().submitting) return;
    const currentGeneration = generation;
    set({ submitting: true });
    try {
      const result = await request();
      if (currentGeneration !== generation) return;
      listVersion++;
      set((state) => ({
        activities: sortActivities(apply(state.activities, result)),
        loading: false,
      }));
      return result;
    } catch (error) {
      if (currentGeneration !== generation) return;
      if ([403, 404].includes(error.response?.status)) {
        set({ activities: [], hasLoaded: false });
        await Promise.all([get().getActivities(), get().getActivityOptions()]);
      }
      if (currentGeneration === generation) throw error;
    } finally {
      if (currentGeneration === generation) set({ submitting: false });
    }
  };

  return {
    ...initialState,
    getActivities: async () => {
      const currentGeneration = generation;
      const version = ++listVersion;
      const isCurrent = () => currentGeneration === generation && version === listVersion;
      set({ loading: true, error: null });
      try {
        const result = await activityService.getActivities();
        if (isCurrent()) set({ activities: sortActivities(result.data), hasLoaded: true });
      } catch (error) {
        if (isCurrent()) set({
          activities: [],
          hasLoaded: false,
          error: error.response?.data?.message || "Failed to retrieve activities",
        });
      } finally {
        if (isCurrent()) set({ loading: false });
      }
    },
    getActivityOptions: async () => {
      const currentGeneration = generation;
      const version = ++optionsVersion;
      const isCurrent = () => currentGeneration === generation && version === optionsVersion;
      set({ optionsLoading: true, optionsError: null });
      try {
        const result = await activityService.getActivityOptions();
        if (isCurrent()) set({ customers: result.data.customers, authors: result.data.authors });
      } catch (error) {
        if (isCurrent()) set({
          customers: [], authors: [],
          optionsError: error.response?.data?.message || "Failed to retrieve activity options",
        });
      } finally {
        if (isCurrent()) set({ optionsLoading: false });
      }
    },
    createActivity: (data) => mutate(
      () => notifyMutation(
        () => activityService.createActivity(data),
        "Activity created successfully",
        "Failed to create activity",
      ),
      (activities, result) => [result.data, ...activities.filter((activity) => activity.id !== result.data.id)],
    ),
    updateActivity: (id, data) => mutate(
      () => notifyMutation(
        () => activityService.updateActivity(id, data),
        "Activity updated successfully",
        "Failed to update activity",
      ),
      (activities, result) => [result.data, ...activities.filter((activity) => activity.id !== id)],
    ),
    deleteActivity: (id) => mutate(
      () => notifyMutation(
        () => activityService.deleteActivity(id),
        "Activity deleted successfully",
        "Failed to delete activity",
      ),
      (activities) => activities.filter((activity) => activity.id !== id),
    ),
    clearActivities: () => {
      generation++;
      set(initialState);
    },
  };
});

export default activityStore;
