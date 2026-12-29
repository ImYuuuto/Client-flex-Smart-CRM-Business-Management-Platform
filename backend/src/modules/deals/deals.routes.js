import { limitCreation } from "../../middlewares/limitCreation.js";
import { Router } from "express";
import * as dealsController from "./deals.controller.js";

import authenticate from "../../middlewares/authenticate.js";
import authorize from "../../middlewares/authorize.js";

const router = Router();

router.use(authenticate);
router.use(authorize("admin", "employee"));

router.get("/", dealsController.getDeals);

router.get("/options", dealsController.getDealOptions);

router.get("/:id", dealsController.getDealById);

router.post("/", limitCreation("deals", dealsController.createDeal));

router.put("/:id", dealsController.updateDeal);

router.patch("/:id/stage", dealsController.updateDealStage);

router.delete("/:id", authorize("admin"), dealsController.deleteDeal);

export default router;
