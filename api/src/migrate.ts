// Applique, dans l'ordre, les fichiers migrations/NNN_*.sql pas encore appliqués.
// Chaque fichier s'exécute dans sa propre transaction ; un verrou consultatif empêche
// deux exécutions simultanées. À lancer avec l'URL du rôle propriétaire (MIGRATION_DATABASE_URL).
import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import pg from 'pg';

// Les migrations vivent à la racine du dépôt (db/migrations) ; l'image Docker les copie dans /app/migrations.
const DOSSIER =
  process.env.MIGRATIONS_DIR ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../db/migrations');
const VERROU = 724_031_946; // identifiant arbitraire, propre à Clemaths

export async function migrer(url: string, journal: (m: string) => void = console.log): Promise<string[]> {
  const client = new pg.Client({ connectionString: url });
  await client.connect();
  const appliquees: string[] = [];
  try {
    await client.query('select pg_advisory_lock($1)', [VERROU]);
    await client.query(`create table if not exists public.migrations_clemaths (
      nom text primary key, appliquee_le timestamptz not null default now())`);
    const faites = new Set(
      (await client.query<{ nom: string }>('select nom from public.migrations_clemaths')).rows.map((r) => r.nom),
    );
    const fichiers = (await readdir(DOSSIER)).filter((f) => /^\d{3}_[a-z0-9_]+\.sql$/.test(f)).sort();
    for (const f of fichiers) {
      if (faites.has(f)) continue;
      const sql = await readFile(path.join(DOSSIER, f), 'utf8');
      await client.query('begin');
      try {
        await client.query(sql);
        await client.query('insert into public.migrations_clemaths (nom) values ($1)', [f]);
        await client.query('commit');
      } catch (e) {
        await client.query('rollback');
        throw new Error(`Migration ${f} en échec : ${(e as Error).message}`);
      }
      appliquees.push(f);
      journal(`migration appliquée : ${f}`);
    }
    if (!appliquees.length) journal('schéma à jour, aucune migration à appliquer');
  } finally {
    await client.query('select pg_advisory_unlock($1)', [VERROU]).catch(() => {});
    await client.end();
  }
  return appliquees;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const url = process.env.MIGRATION_DATABASE_URL;
  if (!url) {
    console.error('MIGRATION_DATABASE_URL manquante');
    process.exit(1);
  }
  migrer(url).catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
