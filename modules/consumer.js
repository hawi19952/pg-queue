import env from '../helpers/env.js'
const queue = env.QUEUE_NAME

/**
 * @param {PgBoss} boss
 * @param {string} queueName
 * @param {CallableFunction} callback
 * @returns {Promise<void>}
 */
async function consume(boss, queueName, callback) {
    await boss.work(queueName, callback)
}

/**
 * @param {import('pg-boss').Job} job
 * @returns {void}
 */
const queueCallback = async ([job]) => {
    const num = job.data
    if ((num % 2) === 0) {
        console.log(`received number is ${num} and it's even 🟢`)
        return
    }
    else {
        console.log(`received number is ${num} and it's odd 🔴`);
        return
    }
}

export default async (boss) => {
    await consume(boss, queue, queueCallback)
}