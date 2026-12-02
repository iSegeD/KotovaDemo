import { sql } from "drizzle-orm";

import { db } from "../db/index.js";

import { absences, customers, employees, shifts } from "../db/schema.js";

import { createDemoData } from "../db/demoData.js";

import { AppError } from "../lib/AppError.js";
import { getEnv } from "../lib/env.js";
import { getToday } from "../lib/date.js";

/**
 * Resets the database and recreates demo data for the current date.
 * @returns Date of the newly created demo data.
 */
export const resetDemo = async () => {
  if (!getEnv().DEMO_RESET_ENABLED) {
    throw new AppError(403, "DEMO_RESET_DISABLED", "Demo reset is disabled");
  }

  return db.transaction(async (tx) => {
    await tx.execute(sql`LOCK TABLE ${employees} IN EXCLUSIVE MODE`);

    const date = getToday();

    await tx.delete(absences);
    await tx.delete(shifts);
    await tx.delete(customers);
    await tx.delete(employees);

    await createDemoData(tx, date);

    return {
      date,
    };
  });
};
