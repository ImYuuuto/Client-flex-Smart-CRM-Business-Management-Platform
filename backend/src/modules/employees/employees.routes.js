import { limitCreation } from "../../middlewares/limitCreation.js";
import { Router } from "express";
import authenticate from "../../middlewares/authenticate.js";
import authorize from "../../middlewares/authorize.js";
import * as employeeController from "./employees.controller.js";

const router = Router();

router.use(authenticate);
router.use(authorize("admin"));

router.get("/", employeeController.getEmployees);

router.get("/:id", employeeController.getEmployeeById);

router.post("/", limitCreation("users", employeeController.createEmployee));

router.put("/:id", employeeController.updateEmployee);

router.patch("/:id/status", employeeController.updateEmployeeStatus);

router.patch("/:id/password", employeeController.resetEmployeePassword);

export default router;
