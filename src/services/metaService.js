import axios from "axios";
import { config } from "../config.js";

const GRAPH_BASE = `https://graph.facebook.com/${config.graphApiVersion}`;

export async function sendText({ accessToken, recipientId, text }) {
  const url = `${GRAPH_BASE}/me/messages`;
  const params = { access_token: accessToken };
  const data = {
    recipient: { id: recipientId },
    messaging_type: "RESPONSE",
    message: { text },
  };
  return axios.post(url, data, { params });
}

export async function sendTypingOn({ accessToken, recipientId }) {
  const url = `${GRAPH_BASE}/me/messages`;
  const params = { access_token: accessToken };
  const data = {
    recipient: { id: recipientId },
    sender_action: "typing_on",
  };
  return axios.post(url, data, { params });
}
