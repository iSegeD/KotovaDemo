import express from "express";

import fs from "node:fs";
import path from "node:path";

import { AppError } from "./lib/AppError.js";
import { errorHandler } from "./middleware/errorHandler.js";

import dashboardRouter from "./routes/dashboardRouter.js";
import absencesRouter from "./routes/absencesRouter.js";
import shiftsRouter from "./routes/shiftsRouter.js";
import demoRouter from "./routes/demoRouter.js";

const app = express();

app.use(express.json());

app.use("/api/dashboard", dashboardRouter);
app.use("/api/absences", absencesRouter);
app.use("/api/shifts", shiftsRouter);
app.use("/api/demo", demoRouter);

app.use("/api", (_req, _res, next) => {
  next(new AppError(404, "ROUTE_NOT_FOUND", "API route not found"));
});

const publicDir = path.join(process.cwd(), "public");

if (fs.existsSync(path.join(publicDir, "index.html"))) {
  app.use(express.static(publicDir));

  // SPA fallback
  app.get("/{*any}", (_req, res, next) => {
    res.sendFile(path.join(publicDir, "index.html"), (err) => {
      if (err) {
        next(err);
      }
    });
  });
}

app.use(errorHandler);

export default app;
