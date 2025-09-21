import { isProduction } from "../config.js";
import { HttpError, BadRequest, NotFound } from "../errors/HttpError.js";
import { logger } from "../utils/logger.js";

export function notFoundHandler(req, res, next) {
  next(NotFound());
}

export function errorHandler(err, req, res, next) {
  // Normalize common parsing error (invalid JSON body)
  let error = err;
  if (err instanceof SyntaxError && "body" in err) {
    error = BadRequest("Invalid JSON body");
  }

  const isHttpError = error instanceof HttpError;
  const status = isHttpError ? error.statusCode : 500;
  const message =
    status === 500 && isProduction ? "Internal Server Error" : error.message;

  const payload = { error: message };

  if (!isProduction) {
    if (error.details) payload.details = error.details;
    payload.name = error.name;
    if (!isHttpError && error.stack) payload.stack = error.stack;
  }

  // Minimal structured log
  logger.error("Request failed", {
    name: error.name,
    message: error.message,
    status,
    path: req.path,
    method: req.method,
  });

  if (res.headersSent) return next(error);
  res.status(status).json(payload);
}
