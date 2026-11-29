import cors from "cors";
import express from "express";

export const createExpressServer = async () => {
  const app = express();

  app.use(express.json(), cors());

  return app;
};
