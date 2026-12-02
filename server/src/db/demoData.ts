import type { db } from "./index.js";

import { employees, customers, shifts, absences } from "./schema.js";

import { toDateTime } from "../lib/date.js";

type Database = Pick<typeof db, "insert">;

/**
 * Finds a record ID by its name.
 * @param items - Array of records containing IDs and names.
 * @param name - Name of the record to find.
 * @returns ID of the matching record.
 * @throws Error if the record is not found.
 */
const getId = (items: { id: number; name: string }[], name: string): number => {
  const item = items.find((item) => item.name === name);

  if (!item) {
    throw new Error(`Demo record not found: ${name}`);
  }

  return item.id;
};

/**
 * Creates fictional employees, customers, shifts and absences.
 * @param database - Database or transaction used to insert records.
 * @param date - Date for demo shifts and absences in YYYY-MM-DD format.
 * @returns Promise that resolves when all demo data is created.
 */
export const createDemoData = async (
  database: Database,
  date: string,
): Promise<void> => {
  const demoEmployees = await database
    .insert(employees)
    .values([
      {
        name: "Aino Demo",
        workingDayStart: "08:00",
        workingDayEnd: "14:00",
      },
      {
        name: "Laura Demo",
      },
      {
        name: "Mikko Demo",
      },
      {
        name: "Sofia Demo",
        workingDayStart: "09:00",
        workingDayEnd: "15:00",
      },
      {
        name: "Elias Demo",
      },
      {
        name: "Emma Demo",
      },
    ])
    .returning();

  const demoCustomers = await database
    .insert(customers)
    .values([
      {
        name: "Asiakas A",
        city: "Espoo",
        district: "Leppävaara",
      },
      {
        name: "Asiakas B",
        city: "Espoo",
        district: "Kera",
      },
      {
        name: "Asiakas C",
        city: "Espoo",
        district: "Tapiola",
      },
      {
        name: "Asiakas D",
        city: "Helsinki",
        district: "Pitäjänmäki",
      },
      {
        name: "Asiakas E",
        city: "Espoo",
        district: "Leppävaara",
      },
      {
        name: "Asiakas F",
        city: "Espoo",
        district: "Kera",
      },
      {
        name: "Asiakas G",
        city: "Helsinki",
        district: "Haaga",
      },
      {
        name: "Asiakas H",
        city: "Vantaa",
        district: "Myyrmäki",
      },
    ])
    .returning();

  const ainoId = getId(demoEmployees, "Aino Demo");
  const lauraId = getId(demoEmployees, "Laura Demo");
  const mikkoId = getId(demoEmployees, "Mikko Demo");
  const sofiaId = getId(demoEmployees, "Sofia Demo");
  const eliasId = getId(demoEmployees, "Elias Demo");
  const emmaId = getId(demoEmployees, "Emma Demo");

  await database.insert(shifts).values([
    {
      customerId: getId(demoCustomers, "Asiakas A"),
      employeeId: ainoId,
      startAt: toDateTime(date, "08:00"),
      endAt: toDateTime(date, "10:00"),
    },
    {
      customerId: getId(demoCustomers, "Asiakas B"),
      employeeId: ainoId,
      startAt: toDateTime(date, "11:00"),
      endAt: toDateTime(date, "13:00"),
    },
    {
      customerId: getId(demoCustomers, "Asiakas C"),
      employeeId: lauraId,
      startAt: toDateTime(date, "10:30"),
      endAt: toDateTime(date, "12:30"),
    },
    {
      customerId: getId(demoCustomers, "Asiakas D"),
      employeeId: lauraId,
      startAt: toDateTime(date, "14:00"),
      endAt: toDateTime(date, "16:00"),
    },
    {
      customerId: getId(demoCustomers, "Asiakas E"),
      employeeId: mikkoId,
      startAt: toDateTime(date, "08:00"),
      endAt: toDateTime(date, "10:00"),
    },
    {
      customerId: getId(demoCustomers, "Asiakas F"),
      employeeId: mikkoId,
      startAt: toDateTime(date, "14:00"),
      endAt: toDateTime(date, "16:00"),
    },
    {
      customerId: getId(demoCustomers, "Asiakas G"),
      employeeId: sofiaId,
      startAt: toDateTime(date, "11:00"),
      endAt: toDateTime(date, "13:00"),
    },
    {
      customerId: getId(demoCustomers, "Asiakas H"),
      employeeId: eliasId,
      startAt: toDateTime(date, "08:00"),
      endAt: toDateTime(date, "09:00"),
    },
    {
      customerId: getId(demoCustomers, "Asiakas A"),
      employeeId: eliasId,
      startAt: toDateTime(date, "14:00"),
      endAt: toDateTime(date, "16:00"),
    },
    {
      customerId: getId(demoCustomers, "Asiakas B"),
      employeeId: null,
      startAt: toDateTime(date, "15:00"),
      endAt: toDateTime(date, "16:00"),
    },
  ]);

  await database.insert(absences).values({
    employeeId: emmaId,
    startAt: toDateTime(date, "08:00"),
    endAt: toDateTime(date, "16:00"),
  });
};
