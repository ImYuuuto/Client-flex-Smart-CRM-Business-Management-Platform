import { limitCreation } from "../../middlewares/limitCreation.js";
import { Router } from "express";
import * as notesController from "./notes.controller.js";
import authenticate from "../../middlewares/authenticate.js";
import authorize from "../../middlewares/authorize.js";
import { validate } from "../../middlewares/validate.js";
import {
  createNoteSchema,
  updateNoteSchema,
} from "../../validation/notesSchema.js";

const router = Router();

router.use(authenticate);
router.use(authorize("admin", "employee"));

router.get("/", notesController.getNotes);
router.get("/options", notesController.getNoteOptions);
router.get("/:id", notesController.getNoteById);
router.post("/", validate(createNoteSchema), limitCreation("notes", notesController.createNote));
router.put("/:id", validate(updateNoteSchema), notesController.updateNote);
router.delete("/:id", notesController.deleteNote);

export default router;
