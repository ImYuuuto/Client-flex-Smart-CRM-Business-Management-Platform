import * as activitiesService from "./activities.service.js";
import { activityIdSchema } from "../../validation/activitiesSchema.js";
import AppError from "../../utils/AppError.js";

const getId = (req) => {
  const result = activityIdSchema.safeParse(req.params.id);
  if (!result.success) throw new AppError("Invalid activity ID", 400);
  return result.data;
};

export const getActivities = async (req, res) => {
  const data = await activitiesService.getActivities(req.user);
  res.status(200).json({ success: true, data });
};

export const getActivityOptions = async (req, res) => {
  const data = await activitiesService.getActivityOptions(req.user);
  res.status(200).json({ success: true, data });
};

export const getActivityById = async (req, res) => {
  const data = await activitiesService.getActivityById(getId(req), req.user);
  res.status(200).json({ success: true, data });
};

export const createActivity = async (req, res) => {
  const data = await activitiesService.createActivity(req.body, req.user);
  res.status(201).json({ success: true, message: "Activity created successfully", data });
};

export const updateActivity = async (req, res) => {
  const data = await activitiesService.updateActivity(getId(req), req.body, req.user);
  res.status(200).json({ success: true, message: "Activity updated successfully", data });
};

export const deleteActivity = async (req, res) => {
  await activitiesService.deleteActivity(getId(req), req.user);
  res.status(200).json({ success: true, message: "Activity deleted successfully" });
};
