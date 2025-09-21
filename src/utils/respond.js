export function ok(res, data = {}) {
  return res.status(200).json({ status: "ok", ...data });
}

export function ack(res, body = "EVENT_RECEIVED") {
  return res.status(200).send(body);
}
