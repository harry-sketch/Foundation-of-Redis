import { channels } from "../channels";
import { subscriber } from "./subscriber";

subscriber.subscribe(channels.EMAILS_CHANNEL, (err) => {
  if (err) {
    console.log(`Failed to Subscribe ${channels.EMAILS_CHANNEL}`, err.message);
    return;
  }
  console.log(` ${channels.EMAILS_CHANNEL} Subscribe successfully!!!!`);
});

subscriber.on("message", (channel, message) => {
  console.log(
    `Received message on channel:${channel} with message: ${JSON.parse(message)}`,
  );
});

subscriber.on("error", (channel: string, message: string) => {
  console.log(
    `Error occured while receiving message:${message} on channel:${channel}`,
  );
});
