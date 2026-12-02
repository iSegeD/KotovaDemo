import { z } from "zod";

export const shiftParamsSchema = z.object({
  shiftId: z.coerce.number().int().positive().max(2147483647),
});

const employeeIdSchema = z.number().int().positive().max(2147483647);

export const assignShiftSchema = z.object({
  employeeId: employeeIdSchema,
  expectedEmployeeId: employeeIdSchema.nullable(),
});

export type AssignShiftInput = z.infer<typeof assignShiftSchema>;