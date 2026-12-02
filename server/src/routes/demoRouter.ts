import { Router } from "express";

import { resetDemoController } from "../controllers/demoController.js";

const router = Router();

router.post("/reset", resetDemoController);

export default router;
