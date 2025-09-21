import "dotenv/config";

const requiredEnv = ["VERIFY_TOKEN", "APP_SECRET", "PAGE_ACCESS_TOKEN"];

const missing = requiredEnv.filter((k) => !process.env[k]);
if (missing.length) {
  throw new Error(
    `Missing required environment variables: ${missing.join(", ")}`
  );
}

export const config = {
  port: Number(process.env.PORT || 3000),
  verifyToken: process.env.VERIFY_TOKEN,
  appSecret: process.env.APP_SECRET,
  pageAccessToken: process.env.PAGE_ACCESS_TOKEN,
  nodeEnv: process.env.NODE_ENV || "development",
  graphApiVersion: process.env.GRAPH_API_VERSION || "v23.0",
};

export const isProduction = config.nodeEnv === "production";
