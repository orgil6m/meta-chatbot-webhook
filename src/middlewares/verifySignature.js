import crypto from "crypto";
import { Forbidden } from "../errors/HttpError.js";

export function verifyMetaSignature(appSecret) {
  return (req, res, buf) => {
    const signature = req.get("x-hub-signature-256");
    if (!signature || !appSecret) return;

    const hash = crypto
      .createHmac("sha256", appSecret)
      .update(buf)
      .digest("hex");
    const expected = `sha256=${hash}`;

    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    const match = a.length === b.length && crypto.timingSafeEqual(a, b);

    if (!match) {
      throw Forbidden("Invalid signature");
    }
  };
}
