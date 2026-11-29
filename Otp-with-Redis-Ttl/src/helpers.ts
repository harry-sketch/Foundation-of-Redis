import { randomInt } from "node:crypto";

export const getOptKey = (phone: number): string => `otp:${phone}`;

export const genOtp = (): string => randomInt(100000, 1000000).toString();
