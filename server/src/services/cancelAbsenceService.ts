import { eq } from "drizzle-orm";

import { db } from "../db/index.js";
import { absences, employees } from "../db/schema.js";
import { AppError } from "../lib/AppError.js";

/**
 * Cancels an employee absence without restoring released shifts.
 * @param absenceId - ID of the absence to cancel.
 * @returns Deleted absence record.
 */
export const cancelAbsence = async (absenceId: number) => {
  return db.transaction(async (tx) => {
    const [absence] = await tx
      .select({
        id: absences.id,
        employeeId: absences.employeeId,
      })
      .from(absences)
      .where(eq(absences.id, absenceId));

    if (!absence) {
      throw new AppError(404, "ABSENCE_NOT_FOUND", "Absence not found");
    }

    await tx
      .select({ id: employees.id })
      .from(employees)
      .where(eq(employees.id, absence.employeeId))
      .for("update");

    const [deletedAbsence] = await tx
      .delete(absences)
      .where(eq(absences.id, absenceId))
      .returning();

    if (!deletedAbsence) {
      throw new AppError(404, "ABSENCE_NOT_FOUND", "Absence not found");
    }

    return deletedAbsence;
  });
};
