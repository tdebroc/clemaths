-- Clemaths : schéma initial.
-- Exécuté par le rôle propriétaire (migrations). L'API se connecte avec le rôle
-- clemaths_app, qui ne peut que lire et écrire les données, jamais toucher au schéma.

create schema if not exists app;

-- Un parent = un compte Firebase (Google ou lien e-mail). Les comptes anonymes ne sont pas stockés.
create table app.parents (
  id            uuid primary key default gen_random_uuid(),
  firebase_uid  text not null unique check (length(firebase_uid) between 1 and 128),
  email         text check (email is null or length(email) <= 320),
  cree_le       timestamptz not null default now(),
  vu_le         timestamptz not null default now()
);

-- Un parent peut suivre plusieurs profils (lui-même, ses enfants). Prénom ou pseudo seulement.
create table app.profils (
  id         uuid primary key default gen_random_uuid(),
  parent_id  uuid not null references app.parents (id) on delete cascade,
  prenom     text not null check (length(btrim(prenom)) between 1 and 40),
  cree_le    timestamptz not null default now(),
  unique (parent_id, prenom)
);
create index profils_parent_idx on app.profils (parent_id);

-- État complet du jeu d'un profil (points, ceintures, badges…), synchronisé entre appareils.
-- version : verrou optimiste, incrémentée à chaque écriture.
create table app.etats_jeu (
  profil_id  uuid primary key references app.profils (id) on delete cascade,
  etat       jsonb not null check (jsonb_typeof(etat) = 'object'),
  version    integer not null check (version > 0),
  maj_le     timestamptz not null default now()
);

-- Référentiel des types d'activité.
create table app.types_activite (
  code     text primary key check (code ~ '^[a-z_]{2,30}$'),
  libelle  text not null
);
insert into app.types_activite (code, libelle) values
  ('cours',         'Cours'),
  ('atelier',       'Atelier'),
  ('bilan',         'Bilan de période'),
  ('consolidation', 'Consolidation avant bilan'),
  ('revision',      'Révision des erreurs'),
  ('dojo',          'Dojo'),
  ('defi',          'Défi du jour'),
  ('bilan_expert',  'Bilan niveau expert'),
  ('chrono',        'Chrono');

-- Une tentative = une activité terminée (un cours lu, un atelier ou un bilan joué…).
-- client_id rend l'envoi idempotent : un renvoi après une coupure réseau ne crée pas de doublon.
create table app.tentatives (
  id            bigint generated always as identity primary key,
  profil_id     uuid not null references app.profils (id) on delete cascade,
  client_id     uuid not null,
  type          text not null references app.types_activite (code),
  activite      text not null check (activite ~ '^[A-Za-z0-9_:-]{1,40}$'),
  annee         smallint check (annee between 1 and 7),
  parcours      text check (parcours in ('numeration', 'geometrie')),
  score         numeric(4, 3) check (score between 0 and 1),
  reussi        boolean,
  nb_questions  smallint check (nb_questions between 0 and 500),
  xp_gagne      integer not null default 0 check (xp_gagne between 0 and 100000),
  duree_s       integer check (duree_s between 0 and 86400),
  terminee_le   timestamptz not null,
  recue_le      timestamptz not null default now(),
  unique (profil_id, client_id)
);
create index tentatives_profil_date_idx on app.tentatives (profil_id, terminee_le desc);
create index tentatives_activite_idx on app.tentatives (activite);

-- Le détail des réponses d'une tentative, pour savoir quelles questions font trébucher.
create table app.reponses (
  tentative_id  bigint not null references app.tentatives (id) on delete cascade,
  rang          smallint not null check (rang between 0 and 999),
  question      text not null check (question ~ '^[A-Za-z0-9_:.-]{1,60}$'),
  correcte      boolean not null,
  repetition    boolean not null default false,
  primary key (tentative_id, rang)
);
create index reponses_question_idx on app.reponses (question);

-- Droits du rôle applicatif, s'il existe (il est créé hors migration, avec son mot de passe).
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'clemaths_app') then
    grant usage on schema app to clemaths_app;
    grant select on app.types_activite to clemaths_app;
    grant select, insert, update, delete on app.parents, app.profils, app.etats_jeu to clemaths_app;
    grant select, insert, delete on app.tentatives, app.reponses to clemaths_app;
  end if;
end
$$;
