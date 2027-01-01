// Commun à toutes les pages : barre, pied de page, cartes, page d'un projet, langue, thème, formulaire.
// Les textes sont dans js/textes.js, les projets dans js/projets.js, le choix de départ dans js/preferences.js.
// Le menu est aussi dans le <noscript> de chaque page : changer les deux ensemble.

// Clé d'accès Web3Forms, reçue par e-mail à sa création. Vide : le formulaire n'envoie rien.
const CLE_WEB3FORMS = '7e70535a-0a74-44da-8674-d4896d9775df';

const ADRESSE = 'tom2007michaut@gmail.com';
const page = document.body.dataset.page;
const courante = (nom) => (page === nom ? ' aria-current="page"' : '');
const racine = document.documentElement;
let langue = racine.lang;

// Un texte est soit une chaîne (la même dans les deux langues), soit { fr, en }.
const tr = (valeur) => (typeof valeur === 'string' ? valeur : valeur[langue]);
const t = (cle) => tr(TEXTES[cle]);

document.getElementById('entete').innerHTML = `
  <div class="conteneur entete-ligne">
    <a class="nom" href="index.html"${courante('accueil')}>Tom Michaut</a>
    <nav class="menu">
      <a href="games.html"${courante('games')} data-i18n="nav.jeux"></a>
      <a href="prototypes.html"${courante('prototypes')} data-i18n="nav.prototypes"></a>
      <a href="about.html"${courante('about')} data-i18n="nav.apropos"></a>
      <div class="reglages">
        <button type="button" class="reglage" id="bouton-langue"></button>
        <button type="button" class="reglage" id="bouton-theme">
          <svg class="icone-soleil" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>
          <svg class="icone-lune" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>
        </button>
      </div>
      <a class="bouton bouton-secondaire" href="contact.html"${courante('contact')}>Contact</a>
    </nav>
  </div>`;

document.getElementById('pied').innerHTML = '<div class="conteneur"><p>© 2027 Tom Michaut</p></div>';

document.body.insertAdjacentHTML('afterbegin',
  '<a class="evitement" href="#contenu" data-i18n="nav.evitement"></a>');
document.body.insertAdjacentHTML('beforeend', `
  <a class="retour-haut cache" href="#contenu"
     data-i18n-aria-label="nav.retourHaut" data-i18n-title="nav.retourHaut">
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
  </a>`);

// L'adresse complète garde ces deux liens sur la page courante, même sur la page 404 qui a une base.
const retourHaut = document.querySelector('.retour-haut');
for (const lien of [document.querySelector('.evitement'), retourHaut]) {
  lien.href = `${location.href.split('#')[0]}#contenu`;
}

// Un texte entre crochets reste à compléter : il est mis en évidence.
const texte = (valeur) => {
  const s = tr(valeur);
  return s.startsWith('[') ? `<span class="a-completer">${s}</span>` : s;
};

function carte(projet, niveau) {
  return `
    <article class="carte">
      <div class="media"><span class="a-completer">${t('projets.image')}</span></div>
      <div class="carte-texte">
        <h${niveau}><a href="project.html?id=${projet.id}">${tr(projet.titre)}</a></h${niveau}>
        <p>${texte(projet.resume)}</p>
        <p class="carte-role">${texte(projet.role)}</p>
      </div>
    </article>`;
}

// data-liste vaut « accueil », « jeu » ou « prototype ». Liste vide : le message de la page reste.
function afficherCartes() {
  const cartes = document.getElementById('cartes');
  if (!cartes) return;
  const liste = cartes.dataset.liste;
  const choisis = PROJETS.filter((p) => (liste === 'accueil' ? p.accueil : p.categorie === liste));
  if (choisis.length) {
    const niveau = liste === 'accueil' ? 3 : 2;
    cartes.innerHTML = choisis.map((p) => carte(p, niveau)).join('');
  }
}

function pageProjet(projet) {
  const [adresse, menu] = projet.categorie === 'prototype'
    ? ['prototypes.html', 'nav.prototypes']
    : ['games.html', 'nav.jeux'];
  const faits = Array.isArray(projet.faits)
    ? `<ul>${projet.faits.map((f) => `<li>${texte(f)}</li>`).join('')}</ul>`
    : `<p>${texte(projet.faits)}</p>`;
  const lignes = ['role', 'equipe', 'moteur', 'langage', 'dates', 'plateforme']
    .map((champ) => `<dt>${t(`projets.${champ}`)}</dt><dd>${texte(projet[champ])}</dd>`)
    .join('');

  return `
    <p class="retour"><a href="${adresse}">← ${t(menu)}</a></p>
    <h1>${tr(projet.titre)}</h1>
    <p>${texte(projet.resume)}</p>
    ${projet.apprend ? `<p>${texte(projet.apprend)}</p>` : ''}
    <div class="projet">
      <div class="media"><span class="a-completer">${t('projets.media')}</span></div>
      <div>
        <dl class="fiche">${lignes}</dl>
        <h2>${t('projets.fait')}</h2>
        ${faits}
      </div>
    </div>`;
}

function afficherProjet() {
  const fiche = document.getElementById('projet');
  if (!fiche) return;
  const id = new URLSearchParams(location.search).get('id');
  const projet = PROJETS.find((p) => p.id === id);
  if (projet) {
    document.title = `${tr(projet.titre)}, Tom Michaut`;
    fiche.innerHTML = pageProjet(projet);
  } else {
    document.title = t('titre.erreur');
    fiche.innerHTML = `
      <h1>${t('erreur.titre')}</h1>
      <p>${t('erreur.texte')}</p>
      <p><a class="bouton bouton-principal" href="index.html">${t('erreur.bouton')}</a></p>`;
  }
}

const boutonLangue = document.getElementById('bouton-langue');
const boutonTheme = document.getElementById('bouton-theme');

function nommer(bouton, nom) {
  bouton.setAttribute('aria-label', nom);
  bouton.title = nom;
}

function majBoutonTheme() {
  nommer(boutonTheme, t(racine.dataset.theme === 'clair' ? 'theme.versSombre' : 'theme.versClair'));
}

const mailLien = () =>
  `mailto:${ADRESSE}?subject=${encodeURIComponent(t('contact.mailObjet'))}&body=${encodeURIComponent(t('contact.mailCorps'))}`;

// Écrit la page dans la langue en cours, sans la recharger : un message en cours de saisie reste.
function traduire() {
  racine.lang = langue;
  for (const el of document.querySelectorAll('[data-i18n]')) {
    el.textContent = t(el.dataset.i18n);
  }
  // Texte qui contient l'adresse de Tom : elle devient un lien.
  for (const el of document.querySelectorAll('[data-i18n-mail]')) {
    el.innerHTML = t(el.dataset.i18nMail).replace(ADRESSE, `<a href="mailto:${ADRESSE}">${ADRESSE}</a>`);
  }
  for (const attribut of ['content', 'placeholder', 'aria-label', 'title']) {
    for (const el of document.querySelectorAll(`[data-i18n-${attribut}]`)) {
      el.setAttribute(attribut, t(el.getAttribute(`data-i18n-${attribut}`)));
    }
  }
  for (const champ of document.querySelectorAll('[data-i18n-erreur]')) {
    champ.dataset.erreur = t(champ.dataset.i18nErreur);
    if (champ.validity.customError) champ.setCustomValidity(champ.dataset.erreur);
  }
  const mail = document.getElementById('mail');
  if (mail) mail.href = mailLien();

  boutonLangue.textContent = langue === 'fr' ? 'EN' : 'FR';
  boutonLangue.lang = langue === 'fr' ? 'en' : 'fr';
  nommer(boutonLangue, t('langue.changer'));
  majBoutonTheme();
  afficherCartes();
  afficherProjet();
  racine.classList.remove('traduction');
}

boutonLangue.addEventListener('click', () => {
  langue = langue === 'fr' ? 'en' : 'fr';
  garderPreference('langue', langue);
  traduire();
  majRetourHaut();
});

boutonTheme.addEventListener('click', () => {
  racine.dataset.theme = racine.dataset.theme === 'clair' ? 'sombre' : 'clair';
  garderPreference('theme', racine.dataset.theme);
  majBoutonTheme();
});

// Tant que le visiteur n'a rien choisi, le thème suit le système.
systemeClair.addEventListener('change', () => {
  racine.dataset.theme = themeVoulu();
  majBoutonTheme();
});

// Une page reprise par le bouton « précédent » applique le dernier choix.
window.addEventListener('pageshow', (evenement) => {
  if (!evenement.persisted) return;
  racine.dataset.theme = themeVoulu();
  langue = langueVoulue();
  traduire();
});

const formulaire = document.getElementById('formulaire');
if (formulaire) {
  const champs = formulaire.querySelectorAll('#nom, #email, #message');
  const piege = formulaire.querySelector('[name="botcheck"]');
  const bouton = formulaire.querySelector('[type="submit"]');
  const statut = document.getElementById('statut');
  const avertissement = document.getElementById('avertissement');

  if (CLE_WEB3FORMS) {
    avertissement.hidden = true;
    document.getElementById('mention-service').hidden = false;
    document.getElementById('intro').dataset.i18n = 'contact.introFormulaire';
  }

  const annoncer = (cle) => {
    statut.dataset.i18nMail = cle;
    statut.hidden = false;
    traduire();
  };

  // Remplace les messages d'erreur du navigateur par ceux de la page, et refuse un champ fait d'espaces.
  const verifier = (champ) => {
    champ.setCustomValidity('');
    if (!champ.value.trim() || !champ.validity.valid) {
      champ.setCustomValidity(champ.dataset.erreur);
    }
  };

  const envoyer = async () => {
    // Case invisible : seul un robot la coche.
    if (piege.checked) {
      annoncer('contact.erreur');
      return;
    }
    const donnees = { access_key: CLE_WEB3FORMS, ...Object.fromEntries(new FormData(formulaire)) };
    bouton.disabled = true;
    annoncer('contact.envoi');
    try {
      const reponse = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(donnees),
        signal: AbortSignal.timeout(15000),
      });
      const resultat = await reponse.json();
      if (!reponse.ok || resultat.success !== true) throw new Error('Envoi refusé');
      formulaire.reset();
      annoncer('contact.succes');
    } catch {
      annoncer('contact.erreur');
    }
    bouton.disabled = false;
  };

  champs.forEach((champ) => champ.addEventListener('input', () => verifier(champ)));
  bouton.addEventListener('click', () => champs.forEach(verifier));
  formulaire.addEventListener('submit', (evenement) => {
    evenement.preventDefault();
    if (CLE_WEB3FORMS) {
      envoyer();
    } else {
      // Un seul avertissement à la fois : celui du haut laisse la place à celui sous le bouton.
      avertissement.hidden = true;
      annoncer('contact.sansEnvoi');
    }
  });
}

// Le bouton de retour en haut apparaît une fois la page défilée, et s'efface quand il couvrirait le formulaire.
function majRetourHaut() {
  const zone = formulaire?.getBoundingClientRect();
  const bouton = retourHaut.getBoundingClientRect();
  const couvre = zone && zone.top < bouton.bottom && zone.bottom > bouton.top && zone.right > bouton.left;
  retourHaut.classList.toggle('cache', window.scrollY < 400 || Boolean(couvre));
}

traduire();
window.addEventListener('scroll', majRetourHaut, { passive: true });
window.addEventListener('resize', majRetourHaut);
majRetourHaut();
