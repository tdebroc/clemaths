// Tests de bout en bout sur un vrai PostgreSQL (npm run db:test), avec l'API connectée
// sous le rôle applicatif, comme en production. Firebase est simulé : « Bearer uid:alice ».
import { after, before, beforeEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import pg from 'pg';
import type { FastifyInstance } from 'fastify';
import { construireApp } from '../src/app.js';
import { empreinteEmail, estAdmin, progression } from '../src/admin.js';
import type { Authentification } from '../src/auth.js';
import { migrer } from '../src/migrate.js';

const URL_PROPRIO = process.env.TEST_MIGRATION_DATABASE_URL ?? 'postgres://proprio:proprio@localhost:54329/clemaths';
const URL_APP = process.env.TEST_DATABASE_URL ?? 'postgres://clemaths_app:app@localhost:54329/clemaths';

const supprimes: string[] = [];
const authSimulee: Authentification = {
  async verifier(jeton, verifierRevocation = false) {
    const [genre, uid] = jeton.split(':');
    if (genre === 'uid' && uid) return { uid, email: `${uid}@exemple.fr`, emailVerifie: true, fournisseur: 'google.com' };
    if (genre === 'nonverifie' && uid) return { uid, email: `${uid}@exemple.fr`, emailVerifie: false, fournisseur: 'password' };
    if (genre === 'revoque' && uid && !verifierRevocation) return { uid, email: `${uid}@exemple.fr`, emailVerifie: true, fournisseur: 'google.com' };
    if (genre === 'anon' && uid) return { uid, email: null, emailVerifie: false, fournisseur: 'anonymous' };
    throw new Error('jeton invalide');
  },
  async supprimerCompte(uid) {
    supprimes.push(uid);
  },
};

let app: FastifyInstance;
let poolApp: pg.Pool;
let proprio: pg.Client;

const appel = (methode: 'GET' | 'PUT' | 'POST' | 'DELETE', url: string, uid?: string, payload?: object) =>
  app.inject({
    method: methode,
    url,
    headers: uid ? { authorization: `Bearer ${uid.includes(':') ? uid : 'uid:' + uid}` } : {},
    ...(payload ? { payload } : {}),
  });

const profilDe = async (uid: string): Promise<string> => (await appel('GET', '/api/v1/moi', uid)).json().profils[0].id;

const tentative = (extra: object = {}) => ({
  client_id: randomUUID(),
  type: 'atelier',
  activite: 'N1',
  annee: 1,
  parcours: 'numeration',
  score: 0.9,
  reussi: true,
  nb_questions: 10,
  xp_gagne: 120,
  terminee_le: new Date().toISOString(),
  reponses: [
    { question: 'N1:0', correcte: true },
    { question: 'N1:1', correcte: false },
    { question: 'N1:1', correcte: true, repetition: true },
  ],
  ...extra,
});

before(async () => {
  proprio = new pg.Client({ connectionString: URL_PROPRIO });
  await proprio.connect();
  await proprio.query('drop schema if exists app cascade; drop table if exists public.migrations_clemaths');
  await migrer(URL_PROPRIO, () => {});
  poolApp = new pg.Pool({ connectionString: URL_APP, max: 3 });
  app = await construireApp({ pool: poolApp, auth: authSimulee, originesAutorisees: ['https://clemaths.fr'], niveauLog: 'silent', empreintesAdmins: new Set([empreinteEmail('admin@exemple.fr'), empreinteEmail('admin2@exemple.fr')]), empreintesRelecteurs: new Set([empreinteEmail('relecteur@exemple.fr')]) });
});

after(async () => {
  await app.close();
  await poolApp.end();
  await proprio.end();
});

beforeEach(async () => {
  await proprio.query('truncate app.parents cascade');
});

describe('migrations', () => {
  test('rejouer les migrations ne fait rien', async () => {
    assert.deepEqual(await migrer(URL_PROPRIO, () => {}), []);
  });

  test("le rôle applicatif ne peut pas modifier le schéma ni le référentiel", async () => {
    await assert.rejects(poolApp.query('drop table app.reponses'), /must be owner|permission denied/);
    await assert.rejects(poolApp.query("insert into app.types_activite values ('pirate', 'x')"), /permission denied/);
    await assert.rejects(poolApp.query('create table app.intrus (x int)'), /permission denied/);
    await assert.rejects(poolApp.query('update app.tentatives set score = 1'), /permission denied/);
  });
});

describe('authentification', () => {
  test('sans jeton : 401', async () => {
    const r = await appel('GET', '/api/v1/moi');
    assert.equal(r.statusCode, 401);
  });

  test('jeton invalide : 401', async () => {
    const r = await app.inject({ method: 'GET', url: '/api/v1/moi', headers: { authorization: 'Bearer nimporte' } });
    assert.equal(r.statusCode, 401);
    assert.equal(r.json().erreur, 'jeton_invalide');
  });

  test('compte anonyme refusé : rien de stocké', async () => {
    const r = await appel('GET', '/api/v1/moi', 'anon:x');
    assert.equal(r.statusCode, 403);
    assert.equal((await proprio.query('select count(*)::int n from app.parents')).rows[0].n, 0);
  });

  test('healthz répond sans base ni jeton', async () => {
    assert.equal((await appel('GET', '/api/healthz')).statusCode, 200);
  });

  test('CORS : seule l’origine autorisée est acceptée', async () => {
    const ok = await app.inject({ method: 'OPTIONS', url: '/api/v1/moi', headers: { origin: 'https://clemaths.fr', 'access-control-request-method': 'GET' } });
    assert.equal(ok.headers['access-control-allow-origin'], 'https://clemaths.fr');
    const ko = await app.inject({ method: 'OPTIONS', url: '/api/v1/moi', headers: { origin: 'https://pirate.example', 'access-control-request-method': 'GET' } });
    assert.equal(ko.headers['access-control-allow-origin'], undefined);
  });
});

describe('compte et profils', () => {
  test('première venue : parent et profil « Moi » créés, une seule fois', async () => {
    const a = (await appel('GET', '/api/v1/moi', 'alice')).json();
    const b = (await appel('GET', '/api/v1/moi', 'alice')).json();
    assert.equal(a.profils.length, 1);
    assert.equal(a.profils[0].prenom, 'Moi');
    assert.equal(a.profils[0].version, 0);
    assert.equal(a.profils[0].id, b.profils[0].id);
    assert.equal(a.email, 'alice@exemple.fr');
  });

  test('ajouter un profil, refuser un doublon, garder au moins un profil', async () => {
    const moi = await profilDe('alice');
    const r = await appel('POST', '/api/v1/profils', 'alice', { prenom: ' Léa ' });
    assert.equal(r.statusCode, 201);
    assert.equal(r.json().prenom, 'Léa');
    assert.equal((await appel('POST', '/api/v1/profils', 'alice', { prenom: 'Léa' })).statusCode, 409);
    assert.equal((await appel('DELETE', `/api/v1/profils/${r.json().id}`, 'alice')).statusCode, 204);
    const dernier = await appel('DELETE', `/api/v1/profils/${moi}`, 'alice');
    assert.equal(dernier.statusCode, 409);
    assert.equal(dernier.json().erreur, 'dernier_profil');
  });

  test('prénom vide refusé', async () => {
    assert.equal((await appel('POST', '/api/v1/profils', 'alice', { prenom: '   ' })).statusCode, 400);
  });
});

describe('état du jeu', () => {
  test('première écriture, mise à jour, puis conflit entre deux appareils', async () => {
    const p = await profilDe('alice');
    const v1 = await appel('PUT', `/api/v1/profils/${p}/etat`, 'alice', { version: 0, etat: { xp: 10 } });
    assert.equal(v1.statusCode, 200);
    assert.equal(v1.json().version, 1);

    const v2 = await appel('PUT', `/api/v1/profils/${p}/etat`, 'alice', { version: 1, etat: { xp: 50 } });
    assert.equal(v2.json().version, 2);

    // Un second appareil resté en version 1 : conflit, il reçoit l'état du serveur pour fusionner.
    const conflit = await appel('PUT', `/api/v1/profils/${p}/etat`, 'alice', { version: 1, etat: { xp: 30 } });
    assert.equal(conflit.statusCode, 409);
    assert.equal(conflit.json().version, 2);
    assert.deepEqual(conflit.json().etat, { xp: 50 });

    // Et une première écriture concurrente (version 0) alors qu'un état existe : conflit aussi.
    assert.equal((await appel('PUT', `/api/v1/profils/${p}/etat`, 'alice', { version: 0, etat: { xp: 1 } })).statusCode, 409);

    const moi = (await appel('GET', '/api/v1/moi', 'alice')).json();
    assert.equal(moi.profils[0].version, 2);
    assert.deepEqual(moi.profils[0].etat, { xp: 50 });
  });

  test('un état qui n’est pas un objet est refusé', async () => {
    const p = await profilDe('alice');
    assert.equal((await appel('PUT', `/api/v1/profils/${p}/etat`, 'alice', { version: 0, etat: [1, 2] })).statusCode, 400);
  });

  test('état trop volumineux refusé', async () => {
    const p = await profilDe('alice');
    const r = await appel('PUT', `/api/v1/profils/${p}/etat`, 'alice', { version: 0, etat: { x: 'a'.repeat(300_000) } });
    assert.equal(r.statusCode, 413);
  });
});

describe('isolation entre parents', () => {
  test('bob ne peut ni lire ni écrire le profil d’alice', async () => {
    const pa = await profilDe('alice');
    await profilDe('bob');
    assert.equal((await appel('PUT', `/api/v1/profils/${pa}/etat`, 'bob', { version: 0, etat: { xp: 999 } })).statusCode, 404);
    assert.equal((await appel('POST', `/api/v1/profils/${pa}/tentatives`, 'bob', { tentatives: [tentative()] })).statusCode, 404);
    assert.equal((await appel('DELETE', `/api/v1/profils/${pa}`, 'bob')).statusCode, 404);
    const n = await proprio.query('select count(*)::int n from app.tentatives');
    assert.equal(n.rows[0].n, 0);
  });

  test('identifiant de profil mal formé : 400', async () => {
    assert.equal((await appel('PUT', '/api/v1/profils/abc/etat', 'alice', { version: 0, etat: {} })).statusCode, 400);
  });
});

describe('tentatives', () => {
  test('un lot renvoyé n’est compté qu’une fois, réponses comprises', async () => {
    const p = await profilDe('alice');
    const lot = { tentatives: [tentative(), tentative({ type: 'bilan', activite: 'B-y2n1', annee: 2, score: 0.6, reussi: false })] };
    const r1 = (await appel('POST', `/api/v1/profils/${p}/tentatives`, 'alice', lot)).json();
    const r2 = (await appel('POST', `/api/v1/profils/${p}/tentatives`, 'alice', lot)).json();
    assert.deepEqual(r1, { recues: 2, nouvelles: 2 });
    assert.deepEqual(r2, { recues: 2, nouvelles: 0 });
    const c = await proprio.query(
      'select (select count(*)::int from app.tentatives) t, (select count(*)::int from app.reponses) r',
    );
    assert.deepEqual(c.rows[0], { t: 2, r: 6 });
    const rangs = await proprio.query('select rang, question, repetition from app.reponses order by tentative_id, rang limit 3');
    assert.deepEqual(rangs.rows, [
      { rang: 0, question: 'N1:0', repetition: false },
      { rang: 1, question: 'N1:1', repetition: false },
      { rang: 2, question: 'N1:1', repetition: true },
    ]);
  });

  test('type d’activité inconnu ignoré sans bloquer le lot', async () => {
    const p = await profilDe('alice');
    const r = (await appel('POST', `/api/v1/profils/${p}/tentatives`, 'alice', { tentatives: [tentative({ type: 'mystere' }), tentative()] })).json();
    assert.deepEqual(r, { recues: 2, nouvelles: 1 });
  });

  test('données invalides refusées', async () => {
    const p = await profilDe('alice');
    for (const mauvaise of [{ score: 1.5 }, { activite: "N1'; drop table x" }, { terminee_le: 'hier' }, { client_id: 'x' }]) {
      const r = await appel('POST', `/api/v1/profils/${p}/tentatives`, 'alice', { tentatives: [tentative(mauvaise)] });
      assert.equal(r.statusCode, 400, JSON.stringify(mauvaise));
    }
    assert.equal((await appel('POST', `/api/v1/profils/${p}/tentatives`, 'alice', { tentatives: [] })).statusCode, 400);
  });
});

describe('RGPD', () => {
  test('export complet des données du parent', async () => {
    const p = await profilDe('alice');
    await appel('PUT', `/api/v1/profils/${p}/etat`, 'alice', { version: 0, etat: { xp: 7 } });
    await appel('POST', `/api/v1/profils/${p}/tentatives`, 'alice', { tentatives: [tentative()] });
    const r = await appel('GET', '/api/v1/moi/export', 'alice');
    assert.equal(r.statusCode, 200);
    const d = r.json();
    assert.equal(d.email, 'alice@exemple.fr');
    assert.deepEqual(d.profils[0].etat, { xp: 7 });
    assert.equal(d.profils[0].tentatives[0].reponses.length, 3);
  });

  test('suppression du compte : tout part en cascade, le compte Firebase aussi', async () => {
    const p = await profilDe('alice');
    await profilDe('bob');
    await appel('PUT', `/api/v1/profils/${p}/etat`, 'alice', { version: 0, etat: { xp: 7 } });
    await appel('POST', `/api/v1/profils/${p}/tentatives`, 'alice', { tentatives: [tentative()] });
    assert.equal((await appel('DELETE', '/api/v1/moi', 'alice')).statusCode, 204);
    assert.ok(supprimes.includes('alice'));
    const c = await proprio.query(`select
      (select count(*)::int from app.parents) pa, (select count(*)::int from app.profils) pr,
      (select count(*)::int from app.etats_jeu) e, (select count(*)::int from app.tentatives) t,
      (select count(*)::int from app.reponses) r`);
    assert.deepEqual(c.rows[0], { pa: 1, pr: 1, e: 0, t: 0, r: 0 }); // il ne reste que bob
  });
});

describe('administration', () => {
  test('la relecture requiert un compte autorisé et vérifié, sans accès aux comptes pour un relecteur', async () => {
    const url = '/api/v1/admin/relecture';
    for (const [uid, statut] of [[undefined, 401], ['alice', 403], ['nonverifie:relecteur', 403],
      ['anon:relecteur', 403], ['revoque:relecteur', 401], ['relecteur', 200], ['admin', 200], ['admin2', 200]] as const) {
      const r = await appel('GET', url, uid);
      assert.equal(r.statusCode, statut);
      assert.ok(r.headers['cache-control']?.includes('no-store'));
      if (statut === 200) assert.deepEqual(r.json(), { autorise: true });
    }
    assert.equal((await appel('GET', '/api/v1/admin/tableau', 'relecteur')).statusCode, 403);
    const n = await proprio.query('select count(*)::int n from app.parents');
    assert.equal(n.rows[0].n, 0);
  });

  test('accès refusé sans jeton, pour un parent ordinaire, une adresse non vérifiée ou un jeton révoqué', async () => {
    const url = '/api/v1/admin/tableau';
    for (const [uid, statut] of [[undefined, 401], ['alice', 403], ['nonverifie:admin', 403],
      ['anon:admin', 403], ['revoque:admin', 401]] as const) {
      const r = await appel('GET', url, uid);
      assert.equal(r.statusCode, statut);
      assert.ok(r.headers['cache-control']?.includes('no-store'));
      assert.equal(r.json().comptes, undefined);
    }
    const n = await proprio.query('select count(*)::int n from app.parents');
    assert.equal(n.rows[0].n, 0);
  });

  test('les deux admins voient uniquement la synthèse, y compris les inscrits sans activité', async () => {
    const p = await profilDe('alice');
    await profilDe('bob');
    await appel('PUT', `/api/v1/profils/${p}/etat`, 'alice', {
      version: 0,
      etat: { lv: { L1: { cours: true, best: .85 }, L2: { best: .849 }, B1: { best: .85 },
        'y2n1-1': { cours: true, best: .9 }, 'B-y2n1': { best: .84 }, inconnu: { best: 1 } }, secret: 'ne pas transmettre' },
    });
    await appel('POST', `/api/v1/profils/${p}/tentatives`, 'alice', { tentatives: [tentative()] });
    for (const admin of ['admin', 'admin2']) {
      const r = await appel('GET', '/api/v1/admin/tableau', admin);
      assert.equal(r.statusCode, 200);
      assert.ok(r.headers['cache-control']?.includes('no-store'));
      const d = r.json();
      assert.deepEqual(d.statistiques, { inscrits: 2, profils: 2, activites: 1 });
      assert.equal(d.comptes.length, 2);
      const a = d.comptes.find((c: { email: string }) => c.email === 'alice@exemple.fr');
      const b = d.comptes.find((c: { email: string }) => c.email === 'bob@exemple.fr');
      assert.deepEqual(a.initiation, { cours: 1, ateliers: 1, bilans: 1 });
      assert.deepEqual(a.approfondissement, { cours: 1, ateliers: 1, bilans: 0 });
      assert.equal(a.activites, 1);
      assert.deepEqual(b.initiation, { cours: 0, ateliers: 0, bilans: 0 });
      assert.equal(b.activites, 0);
      assert.equal(a.niveaux, undefined);
      assert.ok(!r.body.includes('ne pas transmettre'));
      assert.ok(!r.body.includes('firebase_uid'));
      assert.ok(!r.body.includes('reponses'));
    }
    assert.equal((await appel('GET', '/api/v1/admin/tableau?page=0', 'admin')).statusCode, 400);
    assert.deepEqual((await appel('GET', '/api/v1/admin/tableau?page=2', 'admin')).json().comptes, []);
  });

  test('adresses normalisées, états mal formés ignorés et seuils préservés', () => {
    const eh = new Set([empreinteEmail('admin@exemple.fr')]);
    assert.ok(estAdmin({ uid: 'x', email: ' ADMIN@exemple.fr ', emailVerifie: true, fournisseur: 'google.com' }, eh));
    assert.ok(!estAdmin({ uid: 'x', email: 'admin@exemple.fr', emailVerifie: false, fournisseur: 'google.com' }, eh));
    assert.deepEqual(progression([null, { L1: { cours: 'true', best: 2 }, B1: { best: .849 }, 'y2g1-1': { cours: true, best: .85 }, 'y2g1-2': { best: .849 } }]), {
      initiation: { cours: 0, ateliers: 0, bilans: 0 },
      approfondissement: { cours: 1, ateliers: 1, bilans: 0 },
    });
  });
});
