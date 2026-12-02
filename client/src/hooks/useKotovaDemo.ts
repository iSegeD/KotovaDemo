import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getDashboard,
  getShiftCandidates,
  createAbsence,
  cancelAbsence,
  assignShift,
  resetDemo,
} from "../api/kotovaDemoApi";

import type { AssignShiftInput } from "../types/api";

/**
 * Fetches and caches dashboard data for the selected date.
 * @param date - Date in YYYY-MM-DD format.
 * @returns Dashboard query result.
 */
export const useDashboard = (date: string) => {
  return useQuery({
    queryKey: ["dashboard", date],
    queryFn: () => getDashboard(date),
  });
};

/**
 * Fetches and caches replacement candidates for a shift.
 * @param shiftId - Shift identifier.
 * @returns Shift candidates query result.
 */
export const useShiftCandidates = (shiftId: number) => {
  return useQuery({
    queryKey: ["shiftCandidates", shiftId],
    queryFn: () => getShiftCandidates(shiftId),
  });
};

/**
 * Creates an employee absence and invalidates related queries.
 * @returns Create absence mutation.
 */
export const useCreateAbsence = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAbsence,

    onSettled: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["dashboard"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["shiftCandidates"],
        }),
      ]);
    },
  });
};

/**
 * Cancels an employee absence and invalidates related queries.
 * @returns Cancel absence mutation.
 */
export const useCancelAbsence = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelAbsence,

    onSettled: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["dashboard"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["shiftCandidates"],
        }),
      ]);
    },
  });
};

/**
 * Assigns an employee to a shift and invalidates related queries.
 * @returns Assign shift mutation.
 */
export const useAssignShift = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      shiftId,
      input,
    }: {
      shiftId: number;
      input: AssignShiftInput;
    }) => assignShift(shiftId, input),

    onSettled: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["dashboard"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["shiftCandidates"],
        }),
      ]);
    },
  });
};

/**
 * Resets demo data and invalidates related queries.
 * @returns Reset demo mutation.
 */
export const useResetDemo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: resetDemo,

    onSettled: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["dashboard"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["shiftCandidates"],
        }),
      ]);
    },
  });
};
