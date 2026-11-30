import "dotenv/config";
import cors from "cors";
import express from "express";
import { channels } from "./channels";
import { publisher } from "./publisher";

const main = () => {
  const app = express();

  app.use(express.json(), cors());

  app.post("/notfications-publish", async (req, res) => {
    const payload = {
      name: req.body.name,
      email: req.body.email,
      createdAt: new Date().toISOString(),
    };

    const notificationsReceivers = await publisher.publish(
      channels.NOTIFICATIONS_CHANNEL,
      JSON.stringify(payload),
    );

    res.status(200).json({
      message: `Message Publish to ${notificationsReceivers} on ${channels.NOTIFICATIONS_CHANNEL}`,
    });
  });

  app.post("/emails-publish", async (req, res) => {
    const payload = {
      to: req.body.to,
      subject: req.body.from,
      body: req.body.body,
    };

    const emailsReceivers = await publisher.publish(
      channels.EMAILS_CHANNEL,
      JSON.stringify(payload),
    );

    res.status(200).json({
      message: `Message Publish to ${emailsReceivers} on ${channels.EMAILS_CHANNEL}`,
    });
  });

  app.listen(process.env.PORT, () =>
    console.log(`Server is running on PORT:${process.env.PORT}`),
  );
};

main();
