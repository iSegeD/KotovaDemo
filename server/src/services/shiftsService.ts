import { and, eq, gt, lt } from "drizzle-orm";
import { formatInTimeZone } from "date-fns-tz";

import { db } from "../db/index.js";
import { absences, employees, shifts } from "../db/schema.js";

import { AppError } from "../lib/AppError.js";
import { getDayRange, TIME_ZONE, toDateTime } from "../lib/date.js";

import type { AssignShiftInput } from "../schemas/shiftsSchema.js";

type Employee = typeof employees.$inferSelect;
type Shift = typeof shifts.$inferSelect;
type Absence = typeof absences.$inferSelect;

type CandidateUnavailableReason =
  | "EMPLOYEE_INACTIVE"
  | "OUTSIDE_WORKING_HOURS"
  | "EMPLOYEE_ABSENT"
  | "SHIFT_CONFLICT";

/**
 * Checks whether an employee is available for a shift.
 * @param employee - Employee to check.
 * @param shift - Shift to assign.
 * @param employeeShifts - Existing employee shifts.
 * @param employeeAbsences - Existing employee absences.
 * @returns Reason for unavailability or null if available.
 */
export const getUnavailableReason = (
  employee: Employee,
  shift: Shift,
  employeeShifts: Shift[],
  employeeAbsences: Absence[],
): CandidateUnavailableReason | null => {
  if (!employee.active) {
    return "EMPLOYEE_INACTIVE";
  }

  const date = formatInTimeZone(shift.startAt, TIME_ZONE, "yyyy-MM-dd");

  const workingDayStart = toDateTime(
    date,
    employee.workingDayStart.slice(0, 5),
  );

  const workingDayEnd = toDateTime(date, employee.workingDayEnd.slice(0, 5));

  if (shift.startAt < workingDayStart || shift.endAt > workingDayEnd) {
    return "OUTSIDE_WORKING_HOURS";
  }

  const hasAbsence = employeeAbsences.some(
    (absence) => absence.startAt < shift.endAt && absence.endAt > shift.startAt,
  );

  if (hasAbsence) {
    return "EMPLOYEE_ABSENT";
  }

  const hasConflictingShift = employeeShifts.some(
    (assignedShift) =>
      assignedShift.id !== shift.id &&
      assignedShift.startAt < shift.endAt &&
      assignedShift.endAt > shift.startAt,
  );

  if (hasConflictingShift) {
    return "SHIFT_CONFLICT";
  }

  return null;
};

/**
 * Retrieves and ranks candidates for a shift based on
 * availability and daily workload.
 * @param shiftId - ID of the shift.
 * @param database - Database or transaction used to retrieve data.
 * @returns Ranked candidates and the recommended employee ID.
 */
export const getShiftCandidates = async (
  shiftId: number,
  database: Pick<typeof db, "select"> = db,
) => {
  const [shift] = await database
    .select()
    .from(shifts)
    .where(eq(shifts.id, shiftId))
    .limit(1);

  if (!shift) {
    throw new AppError(404, "SHIFT_NOT_FOUND", "Shift not found");
  }

  const date = formatInTimeZone(shift.startAt, TIME_ZONE, "yyyy-MM-dd");

  const { startAt, endAt } = getDayRange(date);

  const [allEmployees, dailyShifts, overlappingAbsences] = await Promise.all([
    database.select().from(employees),

    database
      .select()
      .from(shifts)
      .where(and(lt(shifts.startAt, endAt), gt(shifts.endAt, startAt))),

    database
      .select()
      .from(absences)
      .where(
        and(
          lt(absences.startAt, shift.endAt),
          gt(absences.endAt, shift.startAt),
        ),
      ),
  ]);

  const candidates = allEmployees.map((employee) => {
    const employeeShifts = dailyShifts.filter(
      (item) => item.employeeId === employee.id,
    );

    const employeeAbsences = overlappingAbsences.filter(
      (item) => item.employeeId === employee.id,
    );

    const reason = getUnavailableReason(
      employee,
      shift,
      employeeShifts,
      employeeAbsences,
    );

    const scheduledMinutes = employeeShifts.reduce((total, item) => {
      const start = Math.max(item.startAt.getTime(), startAt.getTime());

      const end = Math.min(item.endAt.getTime(), endAt.getTime());

      return total + (end - start) / 60_000;
    }, 0);

    return {
      id: employee.id,
      name: employee.name,
      workingDayStart: employee.workingDayStart,
      workingDayEnd: employee.workingDayEnd,
      assignedShiftCount: employeeShifts.length,
      scheduledMinutes,
      available: reason === null,
      reason,
    };
  });

  candidates.sort((a, b) => {
    if (a.available !== b.available) {
      return a.available ? -1 : 1;
    }

    return (
      a.scheduledMinutes - b.scheduledMinutes ||
      a.name.localeCompare(b.name, "fi") ||
      a.id - b.id
    );
  });

  const recommendedEmployee = candidates.find(
    (candidate) => candidate.available,
  );

  return {
    shiftId,
    recommendedEmployeeId: recommendedEmployee?.id ?? null,
    candidates,
  };
};

/**
 * Validates employee availability and assigns the employee
 * to a shift within a transaction.
 * @param shiftId - ID of the shift.
 * @param input - Employee assignment data.
 * @returns Updated shift record.
 */
export const assignShift = async (shiftId: number, input: AssignShiftInput) => {
  const { employeeId, expectedEmployeeId } = input;

  return db.transaction(async (tx) => {
    const [employee] = await tx
      .select()
      .from(employees)
      .where(eq(employees.id, employeeId))
      .for("update");

    if (!employee) {
      throw new AppError(404, "EMPLOYEE_NOT_FOUND", "Employee not found");
    }

    const [shift] = await tx
      .select()
      .from(shifts)
      .where(eq(shifts.id, shiftId))
      .for("update");

    if (!shift) {
      throw new AppError(404, "SHIFT_NOT_FOUND", "Shift not found");
    }

    if (shift.employeeId !== expectedEmployeeId) {
      throw new AppError(
        409,
        "ASSIGNMENT_CHANGED",
        "Shift assignment has already changed",
      );
    }

    const { candidates } = await getShiftCandidates(shiftId, tx);

    const candidate = candidates.find(
      (candidate) => candidate.id === employeeId,
    );

    if (!candidate) {
      throw new AppError(404, "EMPLOYEE_NOT_FOUND", "Employee not found");
    }

    if (candidate.reason !== null) {
      throw new AppError(
        409,
        candidate.reason,
        "Employee is not available for this shift",
      );
    }

    const [updatedShift] = await tx
      .update(shifts)
      .set({ employeeId })
      .where(eq(shifts.id, shiftId))
      .returning();

    if (!updatedShift) {
      throw new Error("Failed to assign employee");
    }

    return updatedShift;
  });
};
