import { Router } from "express";
import asyncHandler from "express-async-handler";
import {
  verifyWebhook,
  receiveWebhook,
} from "../controllers/webhookController.js";

const router = Router();

router
  .route("/webhook")
  .get(asyncHandler(verifyWebhook))
  .post(asyncHandler(receiveWebhook));

export default router;
