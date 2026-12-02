import { z } from "zod";

const timeSchema = z.string().regex(
  /^([01]\d|2[0-3]):[0-5]\d$/,
  "Invalid time format",
);

export const createAbsenceSchema = z
  .object({
    employeeId: z.number().int().positive(),
    date: z.iso.date(),
    startTime: timeSchema,
    endTime: timeSchema,
  })
  .refine(
    (data) => data.startTime < data.endTime,
    {
      message: "Start time must be before end time",
      path: ["endTime"],
    },
  );

export type CreateAbsenceInput = z.infer<
  typeof createAbsenceSchema
>;


export const cancelAbsenceParamsSchema = z.object({
  absenceId: z.coerce
    .number()
    .int()
    .positive()
    .max(2147483647),
});