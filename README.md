# Meta Webhook Starter (Express)

Minimal, production-lean template for Facebook Messenger and Instagram Messaging webhooks. Clean structure, small functions, no fluff.

## What You Get

- GET/POST `/webhook` with signature verification
- Controllers + services, centralized Meta API client
- Error handling and a tiny structured logger
- Sample payloads and `.env.example`

## Quickstart

1. Install deps: `npm install`
2. Configure env: `cp .env.example .env` and fill `VERIFY_TOKEN`, `APP_SECRET`, `PAGE_ACCESS_TOKEN`
3. Run locally: `npm run dev`
4. Expose your server publicly using your preferred method (optional).

## Meta Setup

- Callback URL: `https://<your-domain-or-public-url>/webhook`
- Verify Token: value from `.env` `VERIFY_TOKEN`
- Subscribe: messages, messaging_postbacks (and what you need)

## Endpoints

- `GET /webhook` – verification handshake (echoes `hub.challenge`)
- `POST /webhook` – receives Messenger/IG events

Quick check:

```
curl "http://localhost:3000/webhook?hub.mode=subscribe&hub.verify_token=change-me-verify-token&hub.challenge=1234"
```

Send sample events:

```
curl -X POST http://localhost:3000/webhook \
  -H "Content-Type: application/json" \
  --data @docs/sample-events/messenger.text.json

curl -X POST http://localhost:3000/webhook \
  -H "Content-Type: application/json" \
  --data @docs/sample-events/instagram.text.json
```

## Project Layout

```
src/
  app.js                 # Express app
  server.js              # Boot + graceful shutdown
  config.js              # Env + config
  routes/webhook.routes.js
  controllers/{webhook,messenger,instagram}Controller.js
  services/metaService.js
  middlewares/{error,verifySignature}.js
  utils/logger.js
docs/sample-events/*
.env.example
```

## Scripts

- `npm run dev` – dev server (nodemon)
- `npm start` – start server


Notes

- Signature verification (HMAC SHA-256) is built in. In local testing without Meta, requests may not include a signature; that’s fine for dev.
