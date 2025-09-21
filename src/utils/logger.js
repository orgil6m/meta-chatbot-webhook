import { isProduction } from "../config.js";

function format(level, message, meta) {
  const time = new Date().toISOString();
  const base = { time, level, message };
  return meta ? { ...base, ...meta } : base;
}

export const logger = {
  info(message, meta) {
    console.log(format("info", message, meta));
  },
  warn(message, meta) {
    console.warn(format("warn", message, meta));
  },
  error(message, meta) {
    console.error(format("error", message, meta));
  },
  debug(message, meta) {
    if (!isProduction) console.debug(format("debug", message, meta));
  },
};

