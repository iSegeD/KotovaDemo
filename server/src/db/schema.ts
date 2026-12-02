import { sql } from "drizzle-orm";

import {
  pgTable,
  integer,
  varchar,
  boolean,
  time,
  timestamp,
  index,
  check,
} from "drizzle-orm/pg-core";

export const employees = pgTable(
  "employees",
  {
    id: integer("id")
      .primaryKey()
      .generatedAlwaysAsIdentity(),

    name: varchar("name", { length: 100 }).notNull(),

    active: boolean("active")
      .notNull()
      .default(true),

    workingDayStart: time("working_day_start")
      .notNull()
      .default("08:00:00"),

    workingDayEnd: time("working_day_end")
      .notNull()
      .default("16:00:00"),
  },
  (table) => [
    check(
      "employees_valid_working_hours",
      sql`${table.workingDayStart} < ${table.workingDayEnd}`,
    ),
  ],
);

export const customers = pgTable("customers", {
  id: integer("id")
    .primaryKey()
    .generatedAlwaysAsIdentity(),

  name: varchar("name", { length: 100 }).notNull(),

  city: varchar("city", { length: 100 }).notNull(),

  district: varchar("district", { length: 100 }).notNull(),
});

export const shifts = pgTable(
  "shifts",
  {
    id: integer("id")
      .primaryKey()
      .generatedAlwaysAsIdentity(),

    customerId: integer("customer_id")
      .notNull()
      .references(() => customers.id),

    employeeId: integer("employee_id")
      .references(() => employees.id),

    startAt: timestamp("start_at", {
      withTimezone: true,
      mode: "date",
    }).notNull(),

    endAt: timestamp("end_at", {
      withTimezone: true,
      mode: "date",
    }).notNull(),
  },
  (table) => [
    check(
      "shifts_valid_time_range",
      sql`${table.startAt} < ${table.endAt}`,
    ),

    index("shifts_start_at_idx").on(table.startAt),

    index("shifts_employee_time_idx").on(
      table.employeeId,
      table.startAt,
      table.endAt,
    ),
  ],
);

export const absences = pgTable(
  "absences",
  {
    id: integer("id")
      .primaryKey()
      .generatedAlwaysAsIdentity(),

    employeeId: integer("employee_id")
      .notNull()
      .references(() => employees.id),

    startAt: timestamp("start_at", {
      withTimezone: true,
      mode: "date",
    }).notNull(),

    endAt: timestamp("end_at", {
      withTimezone: true,
      mode: "date",
    }).notNull(),
  },
  (table) => [
    check(
      "absences_valid_time_range",
      sql`${table.startAt} < ${table.endAt}`,
    ),

    index("absences_employee_time_idx").on(
      table.employeeId,
      table.startAt,
      table.endAt,
    ),
  ],
);