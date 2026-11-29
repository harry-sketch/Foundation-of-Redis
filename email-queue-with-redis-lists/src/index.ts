import "dotenv/config";
import { EMAILS_QUEUE } from "./constants";
import { createExpressServer } from "./express.server";
import { redis } from "./redis";

const main = async () => {
  const app = createExpressServer();

  app.post("/emails", async (req, res) => {
    const job = {
      to: req.body.to,
      subject: req.body.subject,
      body: req.body.body,
      createdAt: new Date().toISOString(),
    };

    await redis.lpush(EMAILS_QUEUE, JSON.stringify(job));

    res.status(200).json({ message: "Mail send successfully", job });
  });

  app.get("/email/process-one", async (_req, res) => {
    const job = await redis.rpop(EMAILS_QUEUE);

    if (!job) {
      return res.json({ message: "Job not found" });
    }

    res.status(200).json({ message: "email processed", job: JSON.parse(job) });
  });

  app.listen(process.env.PORT, () =>
    console.log(`Serrver is runnign on Port:${process.env.PORT}`),
  );
};

main();
