import { sendText, sendTypingOn } from "../services/metaService.js";

export async function handleMessengerEvent(event, pageToken) {
  const senderId = event.sender?.id;
  const msg = event.message?.text?.trim();
  const postback = event.postback?.payload;

  if (!senderId) return;

  if (msg) {
    await sendTypingOn({ accessToken: pageToken, recipientId: senderId });
    await sendText({
      accessToken: pageToken,
      recipientId: senderId,
      text: `You said: "${msg}". Try "help" for options.`,
    });
  } else if (postback) {
    await sendText({
      accessToken: pageToken,
      recipientId: senderId,
      text: `Postback payload: ${postback}`,
    });
  }
}
