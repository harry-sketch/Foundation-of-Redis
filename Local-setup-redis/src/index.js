import "dotenv/config";
import cors from "cors";
import express from "express";
import Redis from "ioredis";
import mongoose from "mongoose";

const redis = new Redis(process.env.REDIS_URL);

const app = express();

app.use(cors(), express.json());

app.get("/redis", async (_req, res) => {
  const reply = await redis.ping();

  res.json({ redis: reply });
});

app.get("/mongo", async (_req, res) => {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.DB_URL);
  }

  res.json({
    connection: "connected",
  });
});

app.listen(process.env.PORT, () =>
  console.log(`Server is running on port: ${process.env.PORT}`),
);
