export type Employee = {
  id: number;
  name: string;
  active: boolean;
  workingDayStart: string;
  workingDayEnd: string;
  assignedShiftCount: number;
  scheduledMinutes: number;
};

export type Customer = {
  id: number;
  name: string;
  city: string;
  district: string;
};

export type Shift = {
  id: number;
  employeeId: number | null;
  startAt: string;
  endAt: string;
  customer: Customer;
};

export type Absence = {
  id: number;
  employeeId: number;
  startAt: string;
  endAt: string;
};

export type DashboardSummary = {
  totalShifts: number;
  assignedShifts: number;
  unassignedShifts: number;
  absentEmployees: number;
};

export type Dashboard = {
  date: string;
  summary: DashboardSummary;
  shifts: Shift[];
  employees: Employee[];
  absences: Absence[];
};

export type CandidateUnavailableReason =
  | "EMPLOYEE_INACTIVE"
  | "OUTSIDE_WORKING_HOURS"
  | "EMPLOYEE_ABSENT"
  | "SHIFT_CONFLICT";

type CandidateDetails = {
  id: number;
  name: string;
  workingDayStart: string;
  workingDayEnd: string;
  assignedShiftCount: number;
  scheduledMinutes: number;
};

export type Candidate = CandidateDetails &
  (
    | {
        available: true;
        reason: null;
      }
    | {
        available: false;
        reason: CandidateUnavailableReason;
      }
  );

export type ShiftCandidates = {
  shiftId: number;
  recommendedEmployeeId: number | null;
  candidates: Candidate[];
};

export type CreateAbsenceInput = {
  employeeId: number;
  date: string;
  startTime: string;
  endTime: string;
};

export type AssignShiftInput = {
  employeeId: number;
  expectedEmployeeId: number | null;
};

export type ShiftRecord = {
  id: number;
  customerId: number;
  employeeId: number | null;
  startAt: string;
  endAt: string;
};

export type CreateAbsenceResponse = {
  absence: Absence;
  releasedShifts: ShiftRecord[];
};

export type ResetDemoResponse = {
  date: string;
};

export type ApiErrorResponse = {
  error: {
    code: string;
    message: string;
  };
};