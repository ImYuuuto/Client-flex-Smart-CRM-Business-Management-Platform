import * as taskService from "./tasks.service.js";

import {
  createTaskSchema,
  updateTaskSchema,
  updateTaskStatusSchema,
  taskIdSchema,
} from "../../validation/tasksValidation.js";

// Get all accessible tasks
export const getTasks = async (req, res, next) => {
  try {
    const tasks = await taskService.getTasks(req.user);

    res.status(200).json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// Get a specific task
export const getTaskById = async (req, res, next) => {
  try {
    const id = taskIdSchema.parse(req.params.id);

    const task = await taskService.getTaskById(id, req.user);

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// Create a task
export const createTask = async (req, res, next) => {
  try {
    const data = createTaskSchema.parse(req.body);

    const task = await taskService.createTask(data, req.user);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// Update a task
export const updateTask = async (req, res, next) => {
  try {
    const id = taskIdSchema.parse(req.params.id);
    const data = updateTaskSchema.parse(req.body);

    const task = await taskService.updateTask(id, data, req.user);

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a task
export const deleteTask = async (req, res, next) => {
  try {
    const id = taskIdSchema.parse(req.params.id);

    await taskService.deleteTask(id, req.user);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Update task status
export const updateTaskStatus = async (req, res, next) => {
  try {
    const id = taskIdSchema.parse(req.params.id);

    const { status } = updateTaskStatusSchema.parse(req.body);

    const task = await taskService.updateTaskStatus(id, status, req.user);

    res.status(200).json({
      success: true,
      message: "Task status updated successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

export const getTaskOptions = async (req, res, next) => {
  try {
    const options = await taskService.getTaskOptions(req.user);

    return res.status(200).json({
      success: true,
      data: options,
    });
  } catch (error) {
    next(error);
  }
};
