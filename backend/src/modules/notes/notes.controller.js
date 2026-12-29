import * as notesService from "./notes.service.js";
import { noteIdSchema } from "../../validation/notesSchema.js";
import AppError from "../../utils/AppError.js";

const getId = (req) => {
  const result = noteIdSchema.safeParse(req.params.id);
  if (!result.success) throw new AppError("Invalid note ID", 400);
  return result.data;
};

export const getNotes = async (req, res) => {
  const data = await notesService.getNotes(req.user);
  res.status(200).json({ success: true, data });
};

export const getNoteOptions = async (req, res) => {
  const data = await notesService.getNoteOptions(req.user);
  res.status(200).json({ success: true, data });
};

export const getNoteById = async (req, res) => {
  const data = await notesService.getNoteById(getId(req), req.user);
  res.status(200).json({ success: true, data });
};

export const createNote = async (req, res) => {
  const data = await notesService.createNote(req.body, req.user);
  res
    .status(201)
    .json({ success: true, message: "Note created successfully", data });
};

export const updateNote = async (req, res) => {
  const data = await notesService.updateNote(getId(req), req.body, req.user);
  res
    .status(200)
    .json({ success: true, message: "Note updated successfully", data });
};

export const deleteNote = async (req, res) => {
  await notesService.deleteNote(getId(req), req.user);
  res.status(200).json({ success: true, message: "Note deleted successfully" });
};
