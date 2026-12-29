import { Router } from "express";
import authenticate from "../../middlewares/authenticate.js";
import authorize from "../../middlewares/authorize.js";
import { getDashboard } from "./dashboard.controller.js";

const router = Router();

router.get("/", authenticate, authorize("admin", "employee"), getDashboard);

export default router;
