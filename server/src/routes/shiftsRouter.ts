import { Router } from "express";

import {
  getShiftCandidatesController,
  assignShiftController,
} from "../controllers/shiftsController.js";

const router = Router();

router.get(
  "/:shiftId/candidates",
  getShiftCandidatesController,
);

router.patch(
  "/:shiftId/assignment",
  assignShiftController,
);

export default router;