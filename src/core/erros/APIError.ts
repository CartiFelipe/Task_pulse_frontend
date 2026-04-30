type APIErrorType = 1 | 2 | 3 | 0;

export default class APIError extends Error {
  public readonly errorType: APIErrorType;
  public message: string;

  constructor(errorType: APIErrorType, message: string) {
    super(message);
    this.errorType = errorType;
    this.message = message;
  }

  protected formatObject() {
    return {
      errorType: this.errorType,
      message: this.message,
    };
  }

  public static isAPIError(error: unknown): error is APIError {
    return typeof error === "object" && error !== null && "errorType" in error;
  }
}
