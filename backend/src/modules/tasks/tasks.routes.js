import { limitCreation } from "../../middlewares/limitCreation.js";
import { Router } from "express";
import * as taskController from "./tasks.controller.js";

import authenticate from "../../middlewares/authenticate.js";
import authorize from "../../middlewares/authorize.js";

const router = Router();

router.use(authenticate);
// Retrieve tasks
router.get("/", authorize("admin", "employee"), taskController.getTasks);
router.get("/options", authorize("admin"), taskController.getTaskOptions);
router.get("/:id", authorize("admin", "employee"), taskController.getTaskById);

// Create task
router.post("/", authorize("admin"), limitCreation("tasks", taskController.createTask));

// Update task
router.put("/:id", authorize("admin"), taskController.updateTask);

// Update task status
router.patch(
  "/:id/status",
  authorize("admin", "employee"),
  taskController.updateTaskStatus,
);

// Delete task
router.delete("/:id", authorize("admin"), taskController.deleteTask);

export default router;
