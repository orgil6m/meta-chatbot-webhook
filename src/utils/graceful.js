export function createShutdown(server, logger, { timeoutMs = 5000 } = {}) {
  return function shutdown(signal = "shutdown") {
    logger.warn(`${signal} received. Shutting down gracefully...`);
    server.close((err) => {
      if (err) {
        logger.error("Error during shutdown", { error: err });
        process.exit(1);
      }
      process.exit(0);
    });
    setTimeout(() => process.exit(1), timeoutMs).unref();
  };
}

export function wireProcessHandlers(shutdown, logger) {
  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("unhandledRejection", (reason) => {
    logger.error("Unhandled Rejection", { reason });
  });
  process.on("uncaughtException", (err) => {
    logger.error("Uncaught Exception", { error: err });
    shutdown("uncaughtException");
  });
}

