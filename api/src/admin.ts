import { createHash } from 'node:crypto';
import type { Identite } from './auth.js';

// Empreintes des deux adresses autorisées. Le dépôt étant public, pas d'adresse
// personnelle en clair dans le code. L'authentification repose sur Firebase
// et une adresse vérifiée, jamais sur la confidentialité de ces empreintes.
export const EMPREINTES_ADMINS: ReadonlySet<string> = new Set([
  '226079fb26e9d0f5dcbb69a31acd294f8c6c9c0e2aeacf2bc29a138b44510996',
  '68046879c3b42b658530c31e541db46f5cc49e1d78d0bce6aab714260b0543d7',
]);
// Droit de relecture du contenu uniquement, sans accès au tableau des comptes.
export const EMPREINTES_RELECTEURS: ReadonlySet<string> = new Set([
  'c42f7469146231dd4e87a157e91767dec73e06fa4cc82c0a8d103943cc17736d',
]);
export const empreinteEmail = (email: string): string =>
  createHash('sha256').update(email.trim().toLowerCase(), 'utf8').digest('hex');

export function estAdmin(id: Identite, empreintes: ReadonlySet<string> = EMPREINTES_ADMINS): boolean {
  return id.fournisseur !== 'anonymous' && id.emailVerifie === true &&
    typeof id.email === 'string' && empreintes.has(empreinteEmail(id.email));
}

export function peutRelire(id: Identite, admins: ReadonlySet<string> = EMPREINTES_ADMINS,
  relecteurs: ReadonlySet<string> = EMPREINTES_RELECTEURS): boolean {
  return estAdmin(id, admins) || estAdmin(id, relecteurs);
}

type Avancement = { cours: number; ateliers: number; bilans: number };
const vide = (): Avancement => ({ cours: 0, ateliers: 0, bilans: 0 });
const objet = (v: unknown): v is Record<string, unknown> =>
  v !== null && typeof v === 'object' && !Array.isArray(v);

// Compte les validations réellement sauvegardées, par profil et par parcours.
// L'état client peut être incomplet : seules les entrées reconnues sont comptées.
// Ni les noms des profils, ni le détail des réponses ne sont retournés.
export function progression(niveauxParProfil: unknown) {
  const initiation = vide(), approfondissement = vide();
  if (!Array.isArray(niveauxParProfil)) return { initiation, approfondissement };
  for (const niveaux of niveauxParProfil) {
    if (!objet(niveaux)) continue;
    for (const [cle, valeur] of Object.entries(niveaux)) {
      if (!objet(valeur)) continue;
      const bilan = /^(B[1-3]|B-y[12][ng][1-4])$/.test(cle);
      const cours = /^(L[1-5]|M[1-5]|N[1-6]|y[12][ng][1-4]-[1-9][0-9]*)$/.test(cle);
      if (!bilan && !cours) continue;
      const total = /^(B-)?y2/.test(cle) ? approfondissement : initiation;
      const score = typeof valeur.best === 'number' && Number.isFinite(valeur.best) && valeur.best <= 1
        ? valeur.best : 0;
      if (bilan) {
        if (score >= .85) total.bilans++;
      } else {
        if (valeur.cours === true) total.cours++;
        if (score >= .85) total.ateliers++;
      }
    }
  }
  return { initiation, approfondissement };
}
