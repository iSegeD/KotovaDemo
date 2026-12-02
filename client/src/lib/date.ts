import { formatInTimeZone } from "date-fns-tz";
import { fi } from "date-fns/locale";

export const TIME_ZONE = "Europe/Helsinki";

/**
 * Returns today's date in the Finnish time zone.
 * @returns Date in YYYY-MM-DD format.
 */
export const getToday = (): string => {
  return formatInTimeZone(new Date(), TIME_ZONE, "yyyy-MM-dd");
};

/**
 * Formats a date-time value in the Finnish time zone.
 * @param value - ISO date-time string.
 * @returns Time in HH:mm format.
 */
export const formatTime = (value: string): string => {
  return formatInTimeZone(value, TIME_ZONE, "HH:mm");
};

/**
 * Formats a calendar date in Finnish.
 * @param date - Date in YYYY-MM-DD format.
 * @returns Localized date string.
 */
export const formatDate = (date: string): string => {
  return formatInTimeZone(`${date}T00:00:00Z`, "UTC", "EEEE d. MMMM yyyy", {
    locale: fi,
  });
};

/**
 * Moves a calendar date forward or backward.
 * @param date - Date in YYYY-MM-DD format.
 * @param days - Number of days to add or subtract.
 * @returns Updated date in YYYY-MM-DD format.
 */
export const changeDate = (date: string, days: number): string => {
  const value = new Date(`${date}T00:00:00Z`);

  value.setUTCDate(value.getUTCDate() + days);

  return value.toISOString().slice(0, 10);
};

/**
 * Formats a duration in hours and minutes.
 * @param minutes - Total duration in minutes.
 * @returns Formatted duration string.
 */
export const formatDuration = (minutes: number): string => {
  const totalMinutes = Math.round(minutes);
  const hours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;

  if (hours === 0) {
    return `${remainingMinutes} min`;
  }

  if (remainingMinutes === 0) {
    return `${hours} h`;
  }

  return `${hours} h ${remainingMinutes} min`;
};
