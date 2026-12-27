import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

export interface Identite {
  uid: string;
  email: string | null;
  emailVerifie: boolean;
  fournisseur: string; // google.com, password (lien e-mail), anonymous…
}

// Deux opérations seulement : vérifier le jeton d'un parent, et supprimer son compte Firebase.
// Injectées dans l'application pour pouvoir les simuler dans les tests.
export interface Authentification {
  verifier(jeton: string, verifierRevocation?: boolean): Promise<Identite>;
  supprimerCompte(uid: string): Promise<void>;
}

export function authFirebase(projectId: string): Authentification {
  const app = getApps()[0] ?? initializeApp({ projectId });
  const auth = getAuth(app);
  return {
    async verifier(jeton, verifierRevocation = false) {
      const d = await auth.verifyIdToken(jeton, verifierRevocation);
      return { uid: d.uid, email: d.email ?? null, emailVerifie: d.email_verified === true, fournisseur: d.firebase.sign_in_provider };
    },
    async supprimerCompte(uid) {
      try {
        await auth.deleteUser(uid);
      } catch (e) {
        if ((e as { code?: string }).code !== 'auth/user-not-found') throw e;
      }
    },
  };
}
