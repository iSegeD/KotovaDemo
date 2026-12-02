import { Router } from "express";

import { createAbsenceController } from "../controllers/absencesController.js";
import { cancelAbsenceController } from "../controllers/cancelAbsenceController.js";

const router = Router();

router.post("/", createAbsenceController);
router.delete("/:absenceId", cancelAbsenceController);

export default router;
