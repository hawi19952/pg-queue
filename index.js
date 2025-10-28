//TODO: Test the different scenarios where a queue fails and it resumes 
//TODO: Try to backup the data from the queue

import init from "./init/index.js";
import initPgBoss from "./helpers/PgBoss.js";
import env from './helpers/env.js'



const pgBoss = await initPgBoss(env.DB_STRING, env.DB_STRING)
init(pgBoss)