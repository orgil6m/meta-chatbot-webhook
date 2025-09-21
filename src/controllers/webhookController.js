import { config } from "../config.js";
import { handleMessengerEvent } from "./messengerController.js";
import { handleInstagramEvent } from "./instagramController.js";
import { Forbidden, NotFound } from "../errors/HttpError.js";
import { ack } from "../utils/respond.js";

export const verifyWebhook = async (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === config.verifyToken) {
    return res.send(challenge);
  }
  throw Forbidden("Invalid verify token or mode");
};

export const receiveWebhook = async (req, res) => {
  const body = req.body;

  if (body.object !== "page" && body.object !== "instagram") {
    throw NotFound("Unsupported webhook object");
  }

  for (const entry of body.entry || []) {
    for (const event of entry.messaging || []) {
      if (body.object === "page") {
        await handleMessengerEvent(event, config.pageAccessToken);
      } else {
        await handleInstagramEvent(event, config.pageAccessToken);
      }
    }
  }

  return ack(res);
};
