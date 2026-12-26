import { construireApp } from './app.js';
import { authFirebase } from './auth.js';
import { lireConfig } from './config.js';
import { creerPool } from './db.js';

const config = lireConfig();
const pool = creerPool(config.databaseUrl);
const app = await construireApp({
  pool,
  auth: authFirebase(config.firebaseProjectId),
  originesAutorisees: config.originesAutorisees,
  niveauLog: config.niveauLog,
});

// Cloud Run envoie SIGTERM avant d'arrêter une instance : on termine proprement les requêtes en cours.
for (const signal of ['SIGTERM', 'SIGINT'] as const) {
  process.once(signal, async () => {
    await app.close();
    await pool.end();
    process.exit(0);
  });
}

await app.listen({ port: config.port, host: '0.0.0.0' });
