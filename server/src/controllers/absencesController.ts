import type { RequestHandler } from "express";

import { createAbsenceSchema } from "../schemas/absencesSchema.js";

import { createAbsence } from "../services/absencesService.js";

export const createAbsenceController: RequestHandler = async (req, res) => {
  const input = createAbsenceSchema.parse(req.body);

  const result = await createAbsence(input);

  res.status(201).json(result);
};
