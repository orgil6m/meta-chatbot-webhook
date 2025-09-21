export class HttpError extends Error {
  constructor(statusCode, message, options = {}) {
    super(message, options);
    this.name = "HttpError";
    this.statusCode = Number(statusCode) || 500;
    this.details = options.details;
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, HttpError);
    }
  }
}

// Convenience helpers
export const BadRequest = (msg = "Bad Request", details) =>
  new HttpError(400, msg, { details });
export const Unauthorized = (msg = "Unauthorized", details) =>
  new HttpError(401, msg, { details });
export const Forbidden = (msg = "Forbidden", details) =>
  new HttpError(403, msg, { details });
export const NotFound = (msg = "Not Found", details) =>
  new HttpError(404, msg, { details });
export const InternalServerError = (msg = "Internal Server Error", details) =>
  new HttpError(500, msg, { details });
