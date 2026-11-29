import "dotenv/config";
import { createExpressServer } from "./express-server";
import { redis } from "./redis";

const main = async () => {
  const app = await createExpressServer();

  app.post("/user/:id/json", async (req, res) => {
    try {
      const id = req.params.id;

      const userKey = `user:${id}:json`;

      const user = JSON.stringify(req.body);

      await redis.set(userKey, user);

      res.json({ message: "user saved successfully", user: JSON.parse(user) });
    } catch (error) {
      console.log("Something wen wrong", error);
    }
  });

  app.get("/user/:id/json", async (req, res) => {
    try {
      const id = req.params.id;
      const userKey = `user:${id}:json`;

      const user = await redis.get(userKey);

      if (!user) {
        return res.status(400).json({ message: "User not found" });
      }

      res.json({ user: JSON.parse(user) });
    } catch (error) {
      console.log("error in getting user", error);
      res.json({ message: "Error" });
    }
  });

  app.post("/user/:id/hash", async (req, res) => {
    try {
      const id = req.params.id;

      const userKey = `user:${id}:hash`;

      const user = req.body;

      await redis.hset(userKey, user);

      res.json({ message: "User created successfully", user });
    } catch (error) {
      console.log("Something went wrong", error);
    }
  });

  app.get("/user/:id/hash", async (req, res) => {
    const id = req.params.id;

    const userKey = `user:${id}:hash`;

    const user = await redis.hgetall(userKey);

    if (!user) {
      return res.json({ message: "user not found" });
    }

    res.status(200).json({ user });
  });

  app.listen(process.env.PORT, () =>
    console.log(`Server is running on PORT:${process.env.PORT}`),
  );
};

main();
