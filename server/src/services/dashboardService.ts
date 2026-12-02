import { and, asc, gt, lt, eq } from "drizzle-orm";

import { db } from "../db/index.js";
import { absences, customers, employees, shifts } from "../db/schema.js";

import { getDayRange } from "../lib/date.js";

/**
 * Retrieves daily shifts, employees and absences,
 * and calculates employee workload and dashboard statistics.
 * @param date - Selected date in YYYY-MM-DD format.
 * @returns Dashboard data for the selected date.
 */
export const getDashboard = async (date: string) => {
  const { startAt, endAt } = getDayRange(date);

  const [dailyShifts, allEmployees, dailyAbsences] = await Promise.all([
    db
      .select({
        id: shifts.id,
        employeeId: shifts.employeeId,
        startAt: shifts.startAt,
        endAt: shifts.endAt,

        customer: {
          id: customers.id,
          name: customers.name,
          city: customers.city,
          district: customers.district,
        },
      })
      .from(shifts)
      .innerJoin(customers, eq(shifts.customerId, customers.id))
      .where(and(lt(shifts.startAt, endAt), gt(shifts.endAt, startAt)))
      .orderBy(asc(shifts.startAt), asc(shifts.id)),

    db.select().from(employees).orderBy(asc(employees.name)),

    db
      .select()
      .from(absences)
      .where(and(lt(absences.startAt, endAt), gt(absences.endAt, startAt)))
      .orderBy(asc(absences.startAt)),
  ]);

  const employeesWithWorkload = allEmployees.map((employee) => {
    const assignedShifts = dailyShifts.filter(
      (shift) => shift.employeeId === employee.id,
    );

    const scheduledMinutes = assignedShifts.reduce((total, shift) => {
      const start = Math.max(shift.startAt.getTime(), startAt.getTime());

      const end = Math.min(shift.endAt.getTime(), endAt.getTime());

      return total + (end - start) / 60_000;
    }, 0);

    return {
      ...employee,
      assignedShiftCount: assignedShifts.length,
      scheduledMinutes,
    };
  });

  const assignedShiftCount = dailyShifts.filter(
    (shift) => shift.employeeId !== null,
  ).length;

  const absentEmployeeCount = new Set(
    dailyAbsences.map((absence) => absence.employeeId),
  ).size;

  return {
    date,

    summary: {
      totalShifts: dailyShifts.length,
      assignedShifts: assignedShiftCount,
      unassignedShifts: dailyShifts.length - assignedShiftCount,
      absentEmployees: absentEmployeeCount,
    },

    shifts: dailyShifts,
    employees: employeesWithWorkload,
    absences: dailyAbsences,
  };
};
