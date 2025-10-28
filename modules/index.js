import publish from "./publisher.js";
import consumer from "./consumer.js";

export default async function (boss) {
    await publish(boss);
    await consumer(boss);
}