import { Router } from "express";
import authenticate from "../../middlewares/authenticate.js";
import authorize from "../../middlewares/authorize.js";
import { validate } from "../../middlewares/validate.js";
import { companySettingsSchema } from "../../validation/companySchema.js";
import * as companyController from "./company.controller.js";

const router = Router();

router.use(authenticate, authorize("admin"));
router.get("/settings", companyController.getCompanySettings);
router.put("/settings", validate(companySettingsSchema), companyController.updateCompanySettings);

export default router;
