import { and, eq, gt, lt } from "drizzle-orm";

import { db } from "../db/index.js";
import { absences, employees, shifts } from "../db/schema.js";

import { AppError } from "../lib/AppError.js";
import { toDateTime } from "../lib/date.js";

import type { CreateAbsenceInput } from "../schemas/absencesSchema.js";

/**
 * Creates an employee absence and releases overlapping shifts
 * within a transaction.
 * @param input - Employee absence data.
 * @returns Created absence and released shifts.
 */
export const createAbsence = async (input: CreateAbsenceInput) => {
  const { employeeId, date, startTime, endTime } = input;

  const startAt = toDateTime(date, startTime);
  const endAt = toDateTime(date, endTime);

  if (startAt >= endAt) {
    throw new AppError(400, "INVALID_TIME_RANGE", "Invalid absence time range");
  }

  return db.transaction(async (tx) => {
    const [employee] = await tx
      .select()
      .from(employees)
      .where(eq(employees.id, employeeId))
      .for("update");

    if (!employee) {
      throw new AppError(404, "EMPLOYEE_NOT_FOUND", "Employee not found");
    }

    const [existingAbsence] = await tx
      .select({ id: absences.id })
      .from(absences)
      .where(
        and(
          eq(absences.employeeId, employeeId),
          lt(absences.startAt, endAt),
          gt(absences.endAt, startAt),
        ),
      )
      .limit(1);

    if (existingAbsence) {
      throw new AppError(
        409,
        "ABSENCE_CONFLICT",
        "Employee already has an overlapping absence",
      );
    }

    const [absence] = await tx
      .insert(absences)
      .values({
        employeeId,
        startAt,
        endAt,
      })
      .returning();

    if (!absence) {
      throw new Error("Failed to create absence");
    }

    const releasedShifts = await tx
      .update(shifts)
      .set({
        employeeId: null,
      })
      .where(
        and(
          eq(shifts.employeeId, employeeId),
          lt(shifts.startAt, endAt),
          gt(shifts.endAt, startAt),
        ),
      )
      .returning();

    return {
      absence,
      releasedShifts,
    };
  });
};
