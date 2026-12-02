import { api } from "./axios";

import type {
  Absence,
  Dashboard,
  ShiftCandidates,
  CreateAbsenceInput,
  CreateAbsenceResponse,
  AssignShiftInput,
  ShiftRecord,
  ResetDemoResponse,
} from "../types/api";

export const getDashboard = async (date: string): Promise<Dashboard> => {
  const { data } = await api.get<Dashboard>("/dashboard", {
    params: { date },
  });

  return data;
};

export const createAbsence = async (
  input: CreateAbsenceInput,
): Promise<CreateAbsenceResponse> => {
  const { data } = await api.post<CreateAbsenceResponse>("/absences", input);

  return data;
};

export const cancelAbsence = async (absenceId: number): Promise<Absence> => {
  const { data } = await api.delete<Absence>(`/absences/${absenceId}`);

  return data;
};

export const getShiftCandidates = async (
  shiftId: number,
): Promise<ShiftCandidates> => {
  const { data } = await api.get<ShiftCandidates>(
    `/shifts/${shiftId}/candidates`,
  );

  return data;
};

export const assignShift = async (
  shiftId: number,
  input: AssignShiftInput,
): Promise<ShiftRecord> => {
  const { data } = await api.patch<ShiftRecord>(
    `/shifts/${shiftId}/assignment`,
    input,
  );

  return data;
};

export const resetDemo = async (): Promise<ResetDemoResponse> => {
  const { data } = await api.post<ResetDemoResponse>("/demo/reset");

  return data;
};
