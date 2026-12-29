import { limitCreation } from "../../middlewares/limitCreation.js";
import { Router } from "express";
import * as customerController from "./customers.controller.js";
import authenticate from "../../middlewares/authenticate.js";
import authorize from "../../middlewares/authorize.js";

const router = Router();

router.use(authenticate);

// Admin and employee routes
router.get(
  "/",
  authorize("admin", "employee"),
  customerController.getCustomers,
);

// Admin-only options
router.get(
  "/options",
  authorize("admin"),
  customerController.getCustomerOptions,
);

router.get(
  "/:id/details",
  authorize("admin", "employee"),
  customerController.getCustomerDetails,
);

router.get(
  "/:id",
  authorize("admin", "employee"),
  customerController.getCustomerById,
);

router.post(
  "/",
  authorize("admin", "employee"),
  limitCreation("customers", customerController.createCustomer),
);

router.put(
  "/:id",
  authorize("admin", "employee"),
  customerController.updateCustomer,
);

// Admin-only deletion
router.delete("/:id", authorize("admin"), customerController.deleteCustomer);

export default router;
