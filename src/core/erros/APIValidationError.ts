import type { validationIssue } from "../../shared/types";
import APIError from "./APIError.js";

export default class APIValidationError extends APIError {
  public issues: validationIssue[];

  constructor(issues: validationIssue[], message: string) {
    super(0, message);
    this.issues = issues;
  }

  public static isValidationError(error: unknown): error is APIValidationError {
    return APIError.isAPIError(error) && "issues" in error && Array.isArray(error.issues);
  }
}
