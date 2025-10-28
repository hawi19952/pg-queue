import PgBoss from 'pg-boss';
//TODO: Create .env file and parse it

/**
 * @param {string} DB_STRING
 * @param {string} queueName
 * @returns {Promise<PgBoss>}
 */
export default async function initPgBoss(DB_STRING, queueName) {
    const boss = new PgBoss(DB_STRING);
    boss.on('error', console.error)
    await boss.start();
    await boss.createQueue(queueName);
    return boss;
}