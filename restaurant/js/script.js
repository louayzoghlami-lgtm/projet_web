
function verifier(id, condition, message) {
  document.getElementById('err-' + id).textContent = condition ? '' : message;
  return condition;
}
const valeur = (id) => document.getElementById(id).value.trim();
const formulaire = document.getElementById('form');

formulaire.addEventListener('submit', (e) => {
  e.preventDefault();
  const date = valeur('date');
  const nombre = Number(valeur('personnes'));
  const aujourdhui = new Date().toLocaleDateString('en-CA'); // format AAAA-MM-JJ
  const ok = verifier('nom', valeur('nom').length >= 3, 'Au moins 3 caractères.')
    & verifier('date', date >= aujourdhui, 'Choisissez une date à partir d’aujourd’hui.')
    & verifier('personnes', Number.isInteger(nombre) && nombre >= 1 && nombre <= 12, 'Entre 1 et 12 personnes.');
  document.getElementById('ok').textContent = ok ? 'Demande valide (démonstration, rien n’est envoyé).' : '';
  if (ok) formulaire.reset();
});

const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', menu.classList.toggle('ouvert'));
});
menu.addEventListener('click', () => {
  menu.classList.remove('ouvert');
  burger.setAttribute('aria-expanded', false);
});

const filtres = document.querySelectorAll('[data-filtre]');
filtres.forEach((bouton) => {
  bouton.addEventListener('click', () => {
    filtres.forEach((b) => b.setAttribute('aria-pressed', b === bouton));
    document.querySelectorAll('[data-cat]').forEach((plat) => {
      plat.hidden = bouton.dataset.filtre !== 'tout' && plat.dataset.cat !== bouton.dataset.filtre;
    });
  });
});

const observateur = new IntersectionObserver((entrees) => {
  entrees.forEach((entree) => {
    if (entree.isIntersecting) {
      entree.target.classList.remove('cache');
      observateur.unobserve(entree.target);
    }
  });
});
document.querySelectorAll('section:not(.hero)').forEach((section) => {
  section.classList.add('cache');
  observateur.observe(section);
});

document.querySelectorAll('.plats article').forEach((carte) => {
  const bouton = carte.querySelector('.voir');
  const ingredients = carte.querySelector('.ingredients');
  carte.addEventListener('click', () => {
    ingredients.hidden = !ingredients.hidden;
    bouton.setAttribute('aria-expanded', !ingredients.hidden);
    bouton.textContent = ingredients.hidden ? 'Voir les ingrédients' : 'Masquer les ingrédients';
  });
});
