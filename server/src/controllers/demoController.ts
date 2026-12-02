import type { RequestHandler } from "express";

import { resetDemo } from "../services/demoService.js";

export const resetDemoController: RequestHandler = async (_req, res) => {
  const result = await resetDemo();

  res.status(200).json(result);
};
