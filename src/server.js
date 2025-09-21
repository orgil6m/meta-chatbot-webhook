import "dotenv/config";
import app from "./app.js";
import { config } from "./config.js";
import { logger } from "./utils/logger.js";
import { resolveListenHost, resolveListenPort } from "./utils/net.js";
import { createShutdown, wireProcessHandlers } from "./utils/graceful.js";

const server = app.listen(config.port, () => {
  const addr = server.address();
  const host = resolveListenHost(addr);
  const port = resolveListenPort(addr, config.port);
  const where = port ? `http://${host}:${port}` : host;
  logger.info(`Bot listening on ${where}`);
});

const shutdown = createShutdown(server, logger);
wireProcessHandlers(shutdown, logger);
