import Fastify, { type FastifyInstance, type FastifyRequest } from 'fastify';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import type pg from 'pg';
import { z } from 'zod';
import type { Authentification, Identite } from './auth.js';
import { enTransaction } from './db.js';
import { estAdmin, peutRelire, progression } from './admin.js';

declare module 'fastify' {
  interface FastifyRequest {
    identite: Identite | null;
  }
}

export interface Dependances {
  pool: pg.Pool;
  auth: Authentification;
  originesAutorisees: string[];
  niveauLog?: string;
  empreintesAdmins?: ReadonlySet<string>;
  empreintesRelecteurs?: ReadonlySet<string>;
}

const TAILLE_MAX_CORPS = 256 * 1024;

const schemaEtat = z.object({
  version: z.int().min(0),
  etat: z.record(z.string(), z.unknown()),
});

const schemaTentative = z.object({
  client_id: z.uuid(),
  type: z.string().regex(/^[a-z_]{2,30}$/),
  activite: z.string().regex(/^[A-Za-z0-9_:-]{1,40}$/),
  annee: z.int().min(1).max(7).nullish(),
  parcours: z.enum(['numeration', 'geometrie']).nullish(),
  score: z.number().min(0).max(1).nullish(),
  reussi: z.boolean().nullish(),
  nb_questions: z.int().min(0).max(500).nullish(),
  xp_gagne: z.int().min(0).max(100_000).default(0),
  duree_s: z.int().min(0).max(86_400).nullish(),
  terminee_le: z.iso.datetime({ offset: true }),
  reponses: z
    .array(
      z.object({
        question: z.string().regex(/^[A-Za-z0-9_:.-]{1,60}$/),
        correcte: z.boolean(),
        repetition: z.boolean().default(false),
      }),
    )
    .max(200)
    .default([]),
});
const schemaLot = z.object({ tentatives: z.array(schemaTentative).min(1).max(50) });
const schemaProfil = z.object({ prenom: z.string().trim().min(1).max(40) });
const schemaIdProfil = z.object({ id: z.uuid() });

class ErreurHttp extends Error {
  constructor(
    public statut: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

function valider<T>(schema: z.ZodType<T>, donnees: unknown): T {
  const r = schema.safeParse(donnees);
  if (!r.success) throw new ErreurHttp(400, 'requete_invalide', z.prettifyError(r.error));
  return r.data;
}

function identite(req: FastifyRequest): Identite {
  if (!req.identite) throw new ErreurHttp(401, 'non_connecte', 'Connexion requise');
  return req.identite;
}

// Crée le parent à sa première venue (et son profil par défaut), met à jour sa dernière visite.
async function parentDe(c: pg.PoolClient | pg.Pool, id: Identite): Promise<string> {
  const r = await c.query<{ id: string }>(
    `insert into app.parents (firebase_uid, email) values ($1, $2)
     on conflict (firebase_uid) do update set vu_le = now(), email = coalesce(excluded.email, app.parents.email)
     returning id`,
    [id.uid, id.email],
  );
  const parentId = r.rows[0]!.id;
  await c.query(
    `insert into app.profils (parent_id, prenom)
     select $1, 'Moi' where not exists (select 1 from app.profils where parent_id = $1)
     on conflict do nothing`,
    [parentId],
  );
  return parentId;
}

// Vérifie que le profil appartient bien au parent connecté : sinon 404, sans dire s'il existe.
async function profilDuParent(c: pg.PoolClient | pg.Pool, uid: string, profilId: string): Promise<void> {
  const r = await c.query(
    `select 1 from app.profils p join app.parents pa on pa.id = p.parent_id
     where p.id = $1 and pa.firebase_uid = $2`,
    [profilId, uid],
  );
  if (!r.rowCount) throw new ErreurHttp(404, 'profil_introuvable', 'Profil introuvable');
}

export async function construireApp(d: Dependances): Promise<FastifyInstance> {
  const app = Fastify({
    bodyLimit: TAILLE_MAX_CORPS,
    trustProxy: true,
    logger: {
      level: d.niveauLog ?? 'info',
      // Format compris par Cloud Logging ; jamais d'en-tête Authorization ni d'e-mail dans les journaux.
      messageKey: 'message',
      formatters: { level: (l) => ({ severity: l.toUpperCase() }) },
      redact: ['req.headers.authorization'],
    },
  });

  await app.register(cors, {
    origin: d.originesAutorisees,
    methods: ['GET', 'PUT', 'POST', 'DELETE'],
    allowedHeaders: ['Authorization', 'Content-Type'],
    maxAge: 86_400,
  });
  await app.register(rateLimit, {
    max: 120,
    timeWindow: '1 minute', // par adresse IP (derrière le proxy de Cloud Run, grâce à trustProxy)
  });

  app.decorateRequest('identite', null);
  app.addHook('onRequest', async (req, rep) => {
    const administration = req.routeOptions.url?.startsWith('/api/v1/admin/') || req.url.split('?')[0]!.startsWith('/api/v1/admin/');
    if (administration) rep.header('Cache-Control', 'private, no-store');
    const h = req.headers.authorization;
    if (!h?.startsWith('Bearer ')) return;
    let id: Identite;
    try {
      id = await d.auth.verifier(h.slice(7), administration);
    } catch {
      throw new ErreurHttp(401, 'jeton_invalide', 'Session expirée, reconnectez-vous');
    }
    if (id.fournisseur === 'anonymous') throw new ErreurHttp(403, 'compte_anonyme', 'Créez un compte pour sauvegarder');
    req.identite = id;
  });

  app.setErrorHandler((err, req, rep) => {
    if (err instanceof ErreurHttp) return rep.status(err.statut).send({ erreur: err.code, message: err.message });
    const e = err as { statusCode?: number; message?: string };
    if (e.statusCode && e.statusCode < 500)
      return rep.status(e.statusCode).send({ erreur: 'requete_invalide', message: e.message ?? 'Requête invalide' });
    req.log.error({ err }, 'erreur interne');
    return rep.status(500).send({ erreur: 'erreur_interne', message: 'Erreur du serveur, réessayez plus tard' });
  });

  app.get('/api/healthz', async () => ({ ok: true }));

  // Vérification du droit de relecture, sans divulguer aucune donnée de compte.
  app.get('/api/v1/admin/relecture', async (req, rep) => {
    rep.header('Cache-Control', 'private, no-store');
    if (!peutRelire(identite(req), d.empreintesAdmins, d.empreintesRelecteurs)) {
      throw new ErreurHttp(403, 'relecture_interdite', 'Accès réservé à la relecture');
    }
    return { autorise: true };
  });

  // Administration en lecture seule : contrôle des droits avant toute requête de données.
  app.get('/api/v1/admin/tableau', async (req, rep) => {
    rep.header('Cache-Control', 'private, no-store');
    const id = identite(req);
    if (!estAdmin(id, d.empreintesAdmins)) {
      throw new ErreurHttp(403, 'administration_interdite', 'Accès réservé aux administrateurs');
    }
    const { page } = valider(z.object({ page: z.coerce.number().int().min(1).max(100000).default(1) }), req.query);
    const limite = 30;
    const [stats, liste] = await Promise.all([
      d.pool.query(
        `select (select count(*)::int from app.parents) as inscrits,
                (select count(*)::int from app.profils) as profils,
                (select count(*)::int from app.tentatives) as activites`,
      ),
      d.pool.query(
        `with selection as (
           select id, email, cree_le, vu_le from app.parents
           order by cree_le desc, id limit $1 offset $2
         )
         select pa.email, pa.cree_le,
                greatest(pa.vu_le, p.maj_le, t.derniere) as derniere_activite,
                p.profils, p.niveaux, t.activites
         from selection pa
         cross join lateral (
           select count(*)::int as profils, max(e.maj_le) as maj_le,
                  coalesce(jsonb_agg(e.etat->'lv'), '[]'::jsonb) as niveaux
           from app.profils pr left join app.etats_jeu e on e.profil_id = pr.id
           where pr.parent_id = pa.id
         ) p
         cross join lateral (
           select count(*)::int as activites, max(ta.recue_le) as derniere
           from app.profils pr join app.tentatives ta on ta.profil_id = pr.id
           where pr.parent_id = pa.id
         ) t
         order by pa.cree_le desc, pa.id`,
        [limite, (page - 1) * limite],
      ),
    ]);
    return {
      statistiques: stats.rows[0],
      page,
      limite,
      comptes: liste.rows.map((r) => ({
        email: r.email,
        cree_le: r.cree_le,
        derniere_activite: r.derniere_activite,
        profils: r.profils,
        activites: r.activites,
        ...progression(r.niveaux),
      })),
    };
  });

  // Le parent connecté, ses profils et l'état de jeu de chacun (version 0 = rien de sauvegardé).
  app.get('/api/v1/moi', async (req) => {
    const id = identite(req);
    return enTransaction(d.pool, async (c) => {
      const parentId = await parentDe(c, id);
      const r = await c.query(
        `select p.id, p.prenom, coalesce(e.version, 0) as version, e.etat, e.maj_le
         from app.profils p left join app.etats_jeu e on e.profil_id = p.id
         where p.parent_id = $1 order by p.cree_le, p.prenom`,
        [parentId],
      );
      return { email: id.email, profils: r.rows };
    });
  });

  app.post('/api/v1/profils', async (req, rep) => {
    const id = identite(req);
    const { prenom } = valider(schemaProfil, req.body);
    const profil = await enTransaction(d.pool, async (c) => {
      const parentId = await parentDe(c, id);
      const n = await c.query('select count(*)::int as n from app.profils where parent_id = $1', [parentId]);
      if (n.rows[0].n >= 10) throw new ErreurHttp(409, 'trop_de_profils', 'Dix profils au maximum');
      const r = await c.query(
        `insert into app.profils (parent_id, prenom) values ($1, $2)
         on conflict (parent_id, prenom) do nothing returning id, prenom`,
        [parentId, prenom],
      );
      if (!r.rowCount) throw new ErreurHttp(409, 'prenom_deja_pris', 'Ce prénom existe déjà');
      return r.rows[0];
    });
    return rep.status(201).send(profil);
  });

  app.delete('/api/v1/profils/:id', async (req, rep) => {
    const id = identite(req);
    const { id: profilId } = valider(schemaIdProfil, req.params);
    await enTransaction(d.pool, async (c) => {
      await profilDuParent(c, id.uid, profilId);
      const reste = await c.query(
        `select count(*)::int as n from app.profils where parent_id = (select parent_id from app.profils where id = $1)`,
        [profilId],
      );
      if (reste.rows[0].n <= 1) throw new ErreurHttp(409, 'dernier_profil', 'Il faut garder au moins un profil');
      await c.query('delete from app.profils where id = $1', [profilId]);
    });
    return rep.status(204).send();
  });

  // Écriture de l'état avec verrou optimiste : on envoie la version lue ; si un autre appareil
  // a écrit entre-temps, réponse 409 avec l'état du serveur, que l'appli fusionne puis renvoie.
  app.put('/api/v1/profils/:id/etat', async (req, rep) => {
    const id = identite(req);
    const { id: profilId } = valider(schemaIdProfil, req.params);
    const { version, etat } = valider(schemaEtat, req.body);
    return enTransaction(d.pool, async (c) => {
      await profilDuParent(c, id.uid, profilId);
      const r =
        version === 0
          ? await c.query(
              `insert into app.etats_jeu (profil_id, etat, version) values ($1, $2, 1)
               on conflict (profil_id) do nothing returning version`,
              [profilId, etat],
            )
          : await c.query(
              `update app.etats_jeu set etat = $2, version = version + 1, maj_le = now()
               where profil_id = $1 and version = $3 returning version`,
              [profilId, etat, version],
            );
      if (r.rowCount) return { version: r.rows[0].version };
      const actuel = await c.query(
        'select version, etat, maj_le from app.etats_jeu where profil_id = $1',
        [profilId],
      );
      return rep.status(409).send({ erreur: 'conflit_version', ...(actuel.rows[0] ?? { version: 0, etat: null }) });
    });
  });

  // Envoi par lots des activités terminées ; un lot renvoyé n'est compté qu'une fois.
  app.post('/api/v1/profils/:id/tentatives', async (req) => {
    const id = identite(req);
    const { id: profilId } = valider(schemaIdProfil, req.params);
    const { tentatives } = valider(schemaLot, req.body);
    return enTransaction(d.pool, async (c) => {
      await profilDuParent(c, id.uid, profilId);
      let nouvelles = 0;
      for (const t of tentatives) {
        const r = await c.query<{ id: string }>(
          `insert into app.tentatives (profil_id, client_id, type, activite, annee, parcours, score, reussi,
             nb_questions, xp_gagne, duree_s, terminee_le)
           select $1, $2, ta.code, $4, $5, $6, $7, $8, $9, $10, $11, $12
           from app.types_activite ta where ta.code = $3
           on conflict (profil_id, client_id) do nothing returning id`,
          [profilId, t.client_id, t.type, t.activite, t.annee ?? null, t.parcours ?? null, t.score ?? null,
            t.reussi ?? null, t.nb_questions ?? null, t.xp_gagne, t.duree_s ?? null, t.terminee_le],
        );
        const tid = r.rows[0]?.id;
        if (!tid) continue; // déjà reçue, ou type inconnu (ignoré plutôt que de bloquer tout le lot)
        nouvelles++;
        if (t.reponses.length) {
          await c.query(
            `insert into app.reponses (tentative_id, rang, question, correcte, repetition)
             select $1, r.rang - 1, r.question, r.correcte, r.repetition
             from unnest($2::text[], $3::boolean[], $4::boolean[]) with ordinality as r(question, correcte, repetition, rang)`,
            [tid, t.reponses.map((x) => x.question), t.reponses.map((x) => x.correcte), t.reponses.map((x) => x.repetition)],
          );
        }
      }
      return { recues: tentatives.length, nouvelles };
    });
  });

  // RGPD : export de toutes les données du parent (droit d'accès et de portabilité).
  app.get('/api/v1/moi/export', async (req, rep) => {
    const id = identite(req);
    const r = await d.pool.query(
      `select jsonb_build_object(
         'email', pa.email, 'cree_le', pa.cree_le,
         'profils', coalesce((select jsonb_agg(jsonb_build_object(
             'prenom', p.prenom, 'cree_le', p.cree_le,
             'etat', (select e.etat from app.etats_jeu e where e.profil_id = p.id),
             'tentatives', coalesce((select jsonb_agg(jsonb_build_object(
                 'type', t.type, 'activite', t.activite, 'score', t.score, 'reussi', t.reussi,
                 'xp_gagne', t.xp_gagne, 'terminee_le', t.terminee_le,
                 'reponses', coalesce((select jsonb_agg(jsonb_build_object(
                     'question', rp.question, 'correcte', rp.correcte, 'repetition', rp.repetition) order by rp.rang)
                   from app.reponses rp where rp.tentative_id = t.id), '[]'::jsonb))
                 order by t.terminee_le)
               from app.tentatives t where t.profil_id = p.id), '[]'::jsonb))
             order by p.cree_le)
           from app.profils p where p.parent_id = pa.id), '[]'::jsonb)) as donnees
       from app.parents pa where pa.firebase_uid = $1`,
      [id.uid],
    );
    rep.header('Content-Disposition', 'attachment; filename="clemaths-mes-donnees.json"');
    return r.rows[0]?.donnees ?? { profils: [] };
  });

  // RGPD : suppression définitive du compte (base puis compte Firebase).
  app.delete('/api/v1/moi', async (req, rep) => {
    const id = identite(req);
    await d.pool.query('delete from app.parents where firebase_uid = $1', [id.uid]);
    await d.auth.supprimerCompte(id.uid);
    return rep.status(204).send();
  });

  return app;
}
