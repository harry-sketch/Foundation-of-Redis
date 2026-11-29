import "dotenv/config";
import { redis } from "bun";
import { createExpressServer } from "./express.server";
import { genOtp, getOptKey } from "./helpers";

const main = async () => {
  const app = await createExpressServer();

  app.post("/otp", async (req, res) => {
    const phone = req.body.phone as number;

    if (!Number.isInteger(phone)) {
      return res
        .status(400)
        .json({ message: "Please enter a valid phone number" });
    }

    const otpKey = getOptKey(phone);
    const otp = genOtp();

    await redis.set(otpKey, otp, "EX", 30);

    res.status(400).json({ message: "Otp sent", otp });
  });

  app.post("/otp/verify", async (req, res) => {
    const phone = req.body.phone as number;

    const otp = req.body.otp as string;

    if (!Number.isInteger(phone)) {
      return res
        .status(400)
        .json({ message: "Please enter a vaild phone number" });
    }

    if (!otp) {
      return res.status(400).json({ message: "Please enter a valid otp" });
    }

    const otpKey = getOptKey(phone);

    const existingOtp = await redis.get(otpKey);

    if (!existingOtp) {
      return res.status(400).json({ message: "Please enter a valid otp" });
    }

    if (existingOtp !== otp) {
      return res.status(400).json({ message: "Please enter a valid otp" });
    }

    await redis.del(otpKey);

    res.status(200).json({ message: "Otp verified successfully" });
  });

  app.get("/otp/:phone/ttl", async (req, res) => {
    const phone = req.params.phone;

    if (!phone) {
      return res
        .status(400)
        .json({ message: "Please enter a valid phone number" });
    }

    const otpKey = getOptKey(Number(phone));

    const ttl = await redis.ttl(otpKey);

    res.status(200).json({ message: `${otpKey}`, ttl });
  });

  app.listen(process.env.PORT, () =>
    console.log(`Server is running on PORT:${process.env.PORT}`),
  );
};

main();
