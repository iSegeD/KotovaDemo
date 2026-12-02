import { Router } from "express";

import { getDashboardController } from "../controllers/dashboardController.js";

const router = Router();

router.get("/", getDashboardController);

export default router;