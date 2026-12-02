import type { RequestHandler } from "express";

import { cancelAbsenceParamsSchema } from "../schemas/absencesSchema.js";
import { cancelAbsence } from "../services/cancelAbsenceService.js";

export const cancelAbsenceController: RequestHandler = async (req, res) => {
  const { absenceId } = cancelAbsenceParamsSchema.parse(req.params);

  const deletedAbsence = await cancelAbsence(absenceId);

  res.status(200).json(deletedAbsence);
};
