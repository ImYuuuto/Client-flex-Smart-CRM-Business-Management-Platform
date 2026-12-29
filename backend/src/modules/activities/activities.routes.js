import { limitCreation } from "../../middlewares/limitCreation.js";
import { Router } from "express";
import * as activitiesController from "./activities.controller.js";
import authenticate from "../../middlewares/authenticate.js";
import authorize from "../../middlewares/authorize.js";
import { validate } from "../../middlewares/validate.js";
import { createActivitySchema, updateActivitySchema } from "../../validation/activitiesSchema.js";

const router = Router();

router.use(authenticate);
router.use(authorize("admin", "employee"));

router.get("/", activitiesController.getActivities);
router.get("/options", activitiesController.getActivityOptions);
router.get("/:id", activitiesController.getActivityById);
router.post("/", validate(createActivitySchema), limitCreation("activities", activitiesController.createActivity));
router.put("/:id", validate(updateActivitySchema), activitiesController.updateActivity);
router.delete("/:id", activitiesController.deleteActivity);

export default router;
