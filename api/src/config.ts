// Configuration lue une fois au démarrage ; l'API refuse de démarrer s'il manque quelque chose.
export interface Config {
  port: number;
  databaseUrl: string;
  firebaseProjectId: string;
  originesAutorisees: string[];
  niveauLog: string;
}

function requis(nom: string): string {
  const v = process.env[nom];
  if (!v) throw new Error(`Variable d'environnement manquante : ${nom}`);
  return v;
}

export function lireConfig(): Config {
  return {
    port: Number(process.env.PORT ?? 8080),
    databaseUrl: requis('DATABASE_URL'),
    firebaseProjectId: requis('FIREBASE_PROJECT_ID'),
    originesAutorisees: requis('ALLOWED_ORIGINS').split(',').map((s) => s.trim()).filter(Boolean),
    niveauLog: process.env.LOG_LEVEL ?? 'info',
  };
}
