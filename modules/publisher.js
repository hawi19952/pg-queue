import env from "../helpers/env.js";
const queue = env.QUEUE_NAME;

/**
 * @param {PgBoss} boss
 * @returns {Promise<void>}
 */
export default async function publish(boss) {
    const numbers = [1,2,3,4,5,6,7,8,9,9];
    numbers.forEach(async n => {
        await boss.send(queue, n)
    })
}