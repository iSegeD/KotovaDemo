import type { RequestHandler } from "express";

import { dashboardQuerySchema } from "../schemas/dashboardSchema.js";
import { getDashboard } from "../services/dashboardService.js";

export const getDashboardController: RequestHandler = async (req, res) => {
  const { date } = dashboardQuerySchema.parse(req.query);

  const dashboard = await getDashboard(date);

  res.status(200).json(dashboard);
};
