import type { RequestHandler } from "express";

import {
  shiftParamsSchema,
  assignShiftSchema,
} from "../schemas/shiftsSchema.js";

import { getShiftCandidates, assignShift } from "../services/shiftsService.js";

export const getShiftCandidatesController: RequestHandler = async (
  req,
  res,
) => {
  const { shiftId } = shiftParamsSchema.parse(req.params);

  const result = await getShiftCandidates(shiftId);

  res.status(200).json(result);
};

export const assignShiftController: RequestHandler = async (req, res) => {
  const { shiftId } = shiftParamsSchema.parse(req.params);

  const input = assignShiftSchema.parse(req.body);

  const result = await assignShift(shiftId, input);

  res.status(200).json(result);
};
