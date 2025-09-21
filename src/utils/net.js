import { networkInterfaces } from "node:os";

export function getLocalIPv4() {
  const nets = networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net && net.family === "IPv4" && !net.internal) return net.address;
    }
  }
  return "127.0.0.1";
}

export function resolveListenHost(address) {
  if (typeof address === "string") return address;
  const host = address?.address;
  if (!host || host === "::" || host === "0.0.0.0") return getLocalIPv4();
  return host;
}

export function resolveListenPort(address, fallback) {
  if (typeof address === "string") return undefined;
  return address?.port ?? fallback;
}

