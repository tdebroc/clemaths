// Session d'administration séparée de l'application des parents, uniquement en mémoire.
const $ = id => document.getElementById(id);
const nombre = n => new Intl.NumberFormat('fr-FR').format(n);
const date = valeur => valeur ? new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(valeur)) : '—';
const vue = { connexion: $('connexion'), tableau: $('tableau'), message: $('messageConnexion'), login: $('connexionGoogle'), logout: $('deconnexion'), lignes: $('lignes'), statut: $('statut') };
let auth, firebase, page = 1, total = 0, limite = 30, generation = 0;
const texte = (id, valeur) => { $(id).textContent = valeur; };
function nettoyer() {
  vue.tableau.hidden = true;
  vue.connexion.hidden = false;
  vue.logout.hidden = true;
  vue.lignes.replaceChildren();
  for (const id of ['inscrits', 'profils', 'activites', 'plage', 'statut']) texte(id, '—');
  $('vide').hidden = true;
  $('precedent').disabled = $('suivant').disabled = true;
  page = 1;
  total = 0;
}
function cellule(ligne, valeur, classe) {
  const td = document.createElement('td');
  if (classe) td.className = classe;
  td.textContent = valeur;
  ligne.append(td);
  return td;
}
function celluleProgression(ligne, p) {
  const td = cellule(ligne, '', 'progress');
  for (const [valeur, libelle] of [[p.cours, 'cours'], [p.ateliers, 'ateliers'], [p.bilans, 'bilans']]) {
    const b = document.createElement('b'), s = document.createElement('span');
    b.textContent = nombre(valeur);
    s.textContent = ' ' + libelle;
    td.append(b, s, document.createElement('br'));
  }
}
function afficher(d) {
  total = d.statistiques.inscrits;
  page = d.page;
  limite = d.limite;
  for (const id of ['inscrits', 'profils', 'activites']) texte(id, nombre(d.statistiques[id]));
  const fragment = document.createDocumentFragment();
  for (const c of d.comptes) {
    const tr = document.createElement('tr');
    const td = cellule(tr, c.email || 'Adresse non renseignée', 'email');
    const p = document.createElement('div');
    p.className = 'note';
    p.textContent = nombre(c.profils) + (c.profils === 1 ? ' profil' : ' profils');
    td.append(p);
    cellule(tr, date(c.cree_le), 'date');
    cellule(tr, date(c.derniere_activite), 'date');
    celluleProgression(tr, c.initiation);
    celluleProgression(tr, c.approfondissement);
    cellule(tr, nombre(c.activites));
    fragment.append(tr);
  }
  vue.lignes.replaceChildren(fragment);
  $('vide').hidden = d.comptes.length !== 0;
  texte('plage', d.comptes.length ? `${nombre((page - 1) * limite + 1)}–${nombre((page - 1) * limite + d.comptes.length)} sur ${nombre(total)} comptes` : 'Aucun compte sur cette page');
  $('precedent').disabled = page <= 1;
  $('suivant').disabled = page * limite >= total;
  vue.connexion.hidden = true;
  vue.tableau.hidden = false;
  vue.logout.hidden = false;
  vue.statut.textContent = 'Actualisé à ' + new Intl.DateTimeFormat('fr-FR', { timeStyle: 'short' }).format(new Date());
}
async function charger(cible = 1) {
  const u = auth?.currentUser;
  if (!u) return;
  const enCours = ++generation;
  vue.message.textContent = 'Vérification des droits…';
  vue.statut.textContent = 'Chargement…';
  $('actualiser').disabled = $('precedent').disabled = $('suivant').disabled = true;
  try {
    const jeton = await u.getIdToken();
    const r = await fetch('/api/v1/admin/tableau?page=' + encodeURIComponent(cible), {
      headers: { Authorization: 'Bearer ' + jeton }, cache: 'no-store',
    });
    if (enCours !== generation || auth.currentUser !== u) return;
    if (r.status === 401 || r.status === 403) {
      nettoyer();
      vue.message.textContent = r.status === 403 ? 'Ce compte ne dispose pas des droits d’administration.' : 'Session expirée. Reconnectez-vous.';
      await firebase.signOut(auth);
      return;
    }
    if (!r.ok) throw new Error('api');
    const donnees = await r.json();
    if (enCours !== generation || auth.currentUser !== u) return;
    if (!donnees.comptes.length && cible > 1) { await charger(cible - 1); return; }
    afficher(donnees);
    vue.message.textContent = '';
  } catch {
    if (enCours !== generation) return;
    const message = 'Impossible de charger le tableau. Vérifiez votre connexion, puis réessayez.';
    vue.message.textContent = message;
    vue.statut.textContent = message;
  } finally {
    if (enCours === generation) {
      $('actualiser').disabled = false;
      $('precedent').disabled = page <= 1;
      $('suivant').disabled = page * limite >= total;
      vue.login.disabled = false;
    }
  }
}
async function initialiser() {
  try {
    const version = '13.5.1';
    const [a, m] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/' + version + '/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/' + version + '/firebase-auth.js'),
    ]);
    const domaine = /^(www\.)?clemaths\.fr$|^clemaths-prod\.(web\.app|firebaseapp\.com)$/.test(location.hostname);
    const app = a.initializeApp({
      apiKey: 'AIzaSyCMRm7Yf_z77U4GKb2eJIXuLmy8aLw8Qp0',
      authDomain: domaine ? location.hostname : 'clemaths-prod.firebaseapp.com',
      projectId: 'clemaths-prod',
      appId: '1:946201774031:web:1900e37e0e5874956df4ba',
    }, 'clemaths-administration');
    firebase = m;
    auth = m.initializeAuth(app, { persistence: m.inMemoryPersistence, popupRedirectResolver: m.browserPopupRedirectResolver });
    auth.languageCode = 'fr';
    m.onAuthStateChanged(auth, u => {
      if (u) charger();
      else { generation++; nettoyer(); vue.login.disabled = false; }
    });
    vue.login.disabled = false;
  } catch {
    vue.message.textContent = 'La connexion Google est indisponible. Rechargez la page pour réessayer.';
  }
}
vue.login.addEventListener('click', async () => {
  if (!auth || !firebase) return;
  vue.login.disabled = true;
  vue.message.textContent = '';
  try {
    if (auth.currentUser) { await charger(); return; }
    const fournisseur = new firebase.GoogleAuthProvider();
    fournisseur.setCustomParameters({ prompt: 'select_account' });
    await firebase.signInWithPopup(auth, fournisseur);
  } catch {
    vue.message.textContent = 'Connexion interrompue. Réessayez avec un compte autorisé.';
    vue.login.disabled = false;
  }
});
vue.logout.addEventListener('click', async () => {
  generation++;
  nettoyer();
  vue.message.textContent = '';
  try { await firebase.signOut(auth); }
  catch { vue.message.textContent = 'Déconnexion impossible. Fermez cet onglet.'; }
});
$('actualiser').addEventListener('click', () => charger(page));
$('precedent').addEventListener('click', () => charger(Math.max(1, page - 1)));
$('suivant').addEventListener('click', () => charger(page + 1));
// Ne conserve pas de données de tableau après la mise en arrière-plan dans le cache de navigation.
window.addEventListener('pagehide', () => { generation++; nettoyer(); });
window.addEventListener('pageshow', e => { if (e.persisted && auth?.currentUser) charger(); });
initialiser();
