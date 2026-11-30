import Redis from "ioredis";

export const subscriber = new Redis(
  process.env.REDIS_URL ?? "redis://localhost:6379",
);
