import axios from "axios";

import type {
  ApiErrorResponse,
  CandidateUnavailableReason,
} from "../types/api";

export const candidateReasonMessages: Record<
  CandidateUnavailableReason,
  string
> = {
  EMPLOYEE_INACTIVE: "Työntekijä ei ole aktiivinen.",

  OUTSIDE_WORKING_HOURS: "Vuoro on työntekijän työajan ulkopuolella.",

  EMPLOYEE_ABSENT: "Työntekijä on poissa kyseisenä ajankohtana.",

  SHIFT_CONFLICT: "Työntekijällä on toinen vuoro samaan aikaan.",
};

const errorMessages: Record<string, string> = {
  ...candidateReasonMessages,

  VALIDATION_ERROR: "Tarkista antamasi tiedot.",

  INVALID_TIME_RANGE: "Tarkista poissaolon alkamis- ja päättymisaika.",

  EMPLOYEE_NOT_FOUND: "Työntekijää ei löytynyt.",

  SHIFT_NOT_FOUND: "Siivousvuoroa ei löytynyt.",

  ABSENCE_NOT_FOUND: "Poissaoloa ei löytynyt tai se on jo peruttu.",

  ABSENCE_CONFLICT: "Työntekijällä on jo poissaolo kyseisenä ajankohtana.",

  ASSIGNMENT_CHANGED: "Vuoron työntekijä on muuttunut. Yritä uudelleen.",

  DEMO_RESET_DISABLED: "Demotietojen palauttaminen ei ole käytössä.",
};

/**
 * Converts an API error into a user-friendly Finnish message.
 * @param error - Error received during an API request.
 * @returns Localized error message.
 */
export const getApiErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const code = error.response?.data?.error?.code;

    if (code && Object.hasOwn(errorMessages, code)) {
      return errorMessages[code] ?? "Toimintoa ei voitu suorittaa.";
    }

    if (!error.response) {
      return "Yhteyttä palvelimeen ei saatu.";
    }
  }

  return "Toimintoa ei voitu suorittaa. Yritä uudelleen.";
};
