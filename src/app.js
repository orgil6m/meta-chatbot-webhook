import express from "express";
import morgan from "morgan";
import { config } from "./config.js";
import { verifyMetaSignature } from "./middlewares/verifySignature.js";
import { errorHandler, notFoundHandler } from "./middlewares/error.js";
import webhookRoutes from "./routes/webhook.routes.js";
import { ok } from "./utils/respond.js";

const app = express();

// JSON body parser with Meta signature verification
app.use(express.json({ verify: verifyMetaSignature(config.appSecret) }));

// Logging
app.use(morgan("dev"));

// Health check
app.get("/healthz", (req, res) => ok(res));

// Routes
app.use(webhookRoutes);

// 404 and error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
