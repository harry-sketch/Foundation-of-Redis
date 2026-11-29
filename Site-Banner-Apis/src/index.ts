import "dotenv/config";
import { BANNER } from "./constants";
import { createExpressServer } from "./express-server";
import { redis } from "./redis";

const main = async () => {
  const app = await createExpressServer();

  app.post("/banner", async (req, res) => {
    const message = req.body.message as string;

    if (!message) {
      throw new Error("message not found");
    }

    await redis.set(BANNER, message);
    res.json({ success: true });
  });

  app.get("/banner", async (_req, res) => {
    const isExists = await redis.exists(BANNER);

    if (!isExists) {
      throw new Error("Message doses not exists in Redis");
    }

    const message = await redis.get(BANNER);

    res.json({ message });
  });

  app.delete("/banner", async (_req, res) => {
    const isExists = await redis.exists(BANNER);

    if (!isExists) {
      throw new Error("Message does not exists");
    }

    await redis.del(BANNER);

    res.json({ success: true });
  });

  app.get("/banner/exists", async (_req, res) => {
    const message = await redis.exists(BANNER);

    res.json({ exists: Boolean(message) });
  });

  app.listen(process.env.PORT, () =>
    console.log(`Server is running on pORt:${process.env.PORT}`),
  );
};

main();
