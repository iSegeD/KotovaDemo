import { sql } from "drizzle-orm";

import { db, pool } from "./index.js";
import { employees, customers } from "./schema.js";
import { createDemoData } from "./demoData.js";

import { getToday } from "../lib/date.js";

/**
 * Populates an empty database with demo data in a transaction.
 * @returns Promise that resolves when demo data is created.
 * @throws Error if the database already contains data.
 */
const seed = async () => {
  const date = getToday();

  await db.transaction(async (tx) => {
    await tx.execute(sql`LOCK TABLE ${employees} IN EXCLUSIVE MODE`);

    const existingEmployees = await tx
      .select({ id: employees.id })
      .from(employees)
      .limit(1);

    const existingCustomers = await tx
      .select({ id: customers.id })
      .from(customers)
      .limit(1);

    if (existingEmployees.length || existingCustomers.length) {
      throw new Error("Database already contains data.");
    }

    await createDemoData(tx, date);
  });
};

try {
  await seed();
} catch (error) {
  console.error("Failed to create demo data:", error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
