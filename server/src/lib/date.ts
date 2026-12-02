import { formatInTimeZone, fromZonedTime } from "date-fns-tz";

export const TIME_ZONE = "Europe/Helsinki";

/**
 * Returns today's date in the Finnish time zone.
 * @returns Date string in YYYY-MM-DD format.
 */
export const getToday = (): string => {
  return formatInTimeZone(new Date(), TIME_ZONE, "yyyy-MM-dd");
};

/**
 * Converts Finnish local date and time into a Date object.
 * @param date - Date in YYYY-MM-DD format.
 * @param time - Time in HH:mm format.
 * @returns Date object representing the corresponding moment in time.
 */
export const toDateTime = (date: string, time: string): Date => {
  return fromZonedTime(`${date}T${time}:00`, TIME_ZONE);
};

/**
 * Calculates the time range of a selected day in the Finnish time zone.
 * @param date - Date in YYYY-MM-DD format.
 * @returns Start of the selected day and start of the next day as Date objects.
 */
export const getDayRange = (date: string) => {
  const nextDay = new Date(`${date}T00:00:00Z`);

  nextDay.setUTCDate(nextDay.getUTCDate() + 1);

  const nextDate = nextDay.toISOString().slice(0, 10);

  return {
    startAt: toDateTime(date, "00:00"),
    endAt: toDateTime(nextDate, "00:00"),
  };
};
