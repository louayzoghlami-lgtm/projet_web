// Validation d'un champ : affiche le message et renvoie true ou false
function verifier(id, condition, message) {
  document.getElementById('err-' + id).textContent = condition ? '' : message;
  return condition;
}
const valeur = (id) => document.getElementById(id).value.trim();
const formulaire = document.getElementById('form');

formulaire.addEventListener('submit', (e) => {
  e.preventDefault();
  // « & » exécute toutes les vérifications, même après une erreur
  const ok = verifier('nom', valeur('nom').length >= 3, 'Au moins 3 caractères.')
    & verifier('email', /^\S+@\S+\.\S+$/.test(valeur('email')), 'E-mail invalide.')
    & verifier('message', valeur('message').length >= 10, 'Au moins 10 caractères.');
  document.getElementById('ok').textContent = ok ? 'Formulaire valide (démonstration, rien n’est envoyé).' : '';
  if (ok) formulaire.reset();
});

// Mode sombre
const theme = document.getElementById('theme');
theme.addEventListener('click', () => {
  const sombre = document.body.classList.toggle('sombre');
  theme.textContent = sombre ? 'Mode clair' : 'Mode sombre';
});

// Retour en haut
const haut = document.getElementById('haut');
window.addEventListener('scroll', () => { haut.hidden = window.scrollY < 300; });
haut.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
