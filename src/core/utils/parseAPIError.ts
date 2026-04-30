import { APIError, APIValidationError } from "../erros";

export default function parseAPIError(error: unknown) {
  if (APIValidationError.isValidationError(error)) {
    return new APIValidationError(error.issues, error.message);
  }

  if (APIError.isAPIError(error)) {
    return new APIError(error.errorType, error.message);
  }

  return new Error("Unknown API error");
}
