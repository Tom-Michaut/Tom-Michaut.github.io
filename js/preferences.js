// Chargé avant l'affichage, sur toutes les pages : pose le thème et la langue dès le départ.
// Sans choix enregistré : thème du système, langue du navigateur (français si fr, sinon anglais).
function lirePreference(cle) {
  try {
    return localStorage.getItem(cle);
  } catch {
    return null;
  }
}

function garderPreference(cle, valeur) {
  try {
    localStorage.setItem(cle, valeur);
  } catch {
    // Stockage refusé par le navigateur : le choix vaut seulement pour la page ouverte.
  }
}

const systemeClair = window.matchMedia('(prefers-color-scheme: light)');

function themeVoulu() {
  const choix = lirePreference('theme');
  if (choix === 'clair' || choix === 'sombre') return choix;
  return systemeClair.matches ? 'clair' : 'sombre';
}

function langueVoulue() {
  const choix = lirePreference('langue');
  if (choix === 'fr' || choix === 'en') return choix;
  const navigateur = navigator.languages?.[0] || navigator.language || '';
  return navigateur.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

document.documentElement.dataset.theme = themeVoulu();
document.documentElement.lang = langueVoulue();

// Les pages sont écrites en français : en anglais, elles restent masquées le temps d'être traduites.
if (document.documentElement.lang === 'en') {
  document.documentElement.classList.add('traduction');
  // Si un autre script ne se charge pas, la page réapparaît quand même.
  window.addEventListener('load', () => document.documentElement.classList.remove('traduction'));
}
