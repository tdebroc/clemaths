import pg from 'pg';

// Petit pool : Cloud Run limite le nombre d'instances, et Neon mutualise derrière son « pooler ».
// Les connexions inactives sont fermées vite pour laisser la base s'endormir (et ne rien coûter).
export function creerPool(url: string): pg.Pool {
  const pool = new pg.Pool({
    connectionString: url,
    max: 5,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 15_000, // le réveil de Neon peut prendre quelques secondes
    query_timeout: 10_000, // côté client : le « pooler » de Neon refuse les paramètres de session au démarrage
  });
  pool.on('error', () => {}); // une connexion inactive coupée par Neon ne doit pas tuer le processus
  return pool;
}

export async function enTransaction<T>(pool: pg.Pool, f: (c: pg.PoolClient) => Promise<T>): Promise<T> {
  const c = await pool.connect();
  try {
    await c.query('begin');
    const r = await f(c);
    await c.query('commit');
    return r;
  } catch (e) {
    await c.query('rollback').catch(() => {});
    throw e;
  } finally {
    c.release();
  }
}
