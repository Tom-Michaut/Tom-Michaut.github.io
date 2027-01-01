// Liste des projets. Ajouter un jeu ou un prototype = ajouter une entrée ici.
// L'ordre de la liste est l'ordre d'affichage.
//   id        : dans l'adresse de la page, project.html?id=... (unique, sans espace ni accent)
//   categorie : 'jeu' (page Games) ou 'prototype' (page Prototypes)
//   accueil   : true pour le mettre en avant sur l'accueil
//   faits     : liste de phrases, ou une seule phrase
//   apprend   : facultatif
// Un texte qui diffère en anglais s'écrit { fr: '…', en: '…' } ; sinon une seule chaîne suffit.
// Un texte qui commence par [ est affiché comme restant à compléter.
const PROJETS = [
  {
    id: 'marrow',
    categorie: 'jeu',
    accueil: true,
    titre: "Marrow The Crypt's Hollow",
    resume: { fr: 'Jeu de plateforme 2.5D.', en: '2.5D platformer.' },
    role: { fr: 'Game Designer et programmeur', en: 'Game Designer and Programmer' },
    equipe: { fr: '12 personnes', en: '12 people' },
    moteur: 'Unity',
    langage: 'C#',
    dates: { fr: 'Mars à avril 2026', en: 'March to April 2026' },
    plateforme: 'PC, mobile',
    faits: [
      { fr: 'Système de caméra modulaire et personnalisable', en: 'Modular, customisable camera system' },
      { fr: 'Système de plateformes modulaire', en: 'Modular platform system' },
      { fr: 'Caméra et plateformes transformées en outils pour faciliter la conception des niveaux', en: 'Camera and platform systems turned into tools to make level design easier' },
      { fr: "Création et optimisation d'un système de killzones et de checkpoints", en: 'Kill zone and checkpoint system, created and optimised' },
      { fr: "Système d'objets à collectionner, modulaire et personnalisable", en: 'Modular, customisable collectibles' },
      { fr: "Conception d'un niveau complet de jeu de plateforme modulaire", en: 'Design of a complete modular platformer level' },
      { fr: 'Présentation du projet en français devant un jury de professionnels du jeu vidéo', en: 'Project presented in French to a jury of industry professionals' },
    ],
  },
  {
    id: 'euclids-paradox',
    categorie: 'jeu',
    accueil: true,
    titre: "Euclid's Paradox",
    resume: { fr: 'Jeu de réflexion de type Sokoban.', en: 'Sokoban-like puzzle game.' },
    role: { fr: 'Game Designer, programmeur et Digital Artist', en: 'Game Designer, Programmer and Digital Artist' },
    equipe: { fr: '4 personnes', en: '4 people' },
    moteur: 'Godot',
    langage: 'C#',
    dates: { fr: 'Février à avril 2025', en: 'February to April 2025' },
    plateforme: 'PC',
    faits: [
      { fr: 'Système de déplacement sur une grille', en: 'Grid-based movement system' },
      { fr: 'Système de sauvegarde en JSON', en: 'JSON save system' },
      { fr: 'Menu principal', en: 'Main menu' },
      { fr: 'Création et équilibrage de plusieurs niveaux de puzzle', en: 'Several puzzle levels created and balanced' },
      { fr: 'Visuels des menus et jeux de tuiles', en: 'Menu visuals and tile sets' },
      { fr: 'Présentation du projet en anglais devant un jury de professionnels du jeu vidéo', en: 'Project presented in English to a jury of industry professionals' },
    ],
  },
  {
    id: 'brake-point',
    categorie: 'jeu',
    accueil: true,
    titre: 'Brake Point',
    resume: { fr: 'Serious game qui se joue avec un seul bouton.', en: 'One-button serious game.' },
    apprend: { fr: '[à compléter par Tom : ce que le joueur apprend]', en: '[to be completed by Tom: what the player learns]' },
    role: { fr: 'Game Designer, programmeur et Digital Artist', en: 'Game Designer, Programmer and Digital Artist' },
    equipe: { fr: 'Projet solo', en: 'Solo project' },
    moteur: 'Godot',
    langage: 'C#',
    dates: { fr: 'Mai à juin 2025', en: 'May to June 2025' },
    plateforme: 'Mobile',
    faits: [
      { fr: 'Développement complet, de la conception à la livraison', en: 'Full development, from concept to delivery' },
      { fr: "Conception des mécanismes d'apprentissage", en: 'Design of the learning mechanics' },
      { fr: 'Commandes à un seul bouton et retours tactiles', en: 'One-button controls and tactile feedback' },
      { fr: 'Création et perfectionnement de tous les éléments graphiques', en: 'All graphics made and refined' },
      { fr: 'Présentation du projet en français devant un jury de professionnels du jeu vidéo', en: 'Project presented in French to a jury of industry professionals' },
    ],
  },
  {
    id: 'dont-drop-the-rhum',
    categorie: 'jeu',
    accueil: false,
    titre: "Don't Drop the Rhum",
    resume: { fr: '[à compléter par Tom : genre et principe du jeu, en une phrase]', en: '[to be completed by Tom: genre and idea of the game, in one sentence]' },
    role: { fr: '[à compléter par Tom]', en: '[to be completed by Tom]' },
    equipe: { fr: '[à compléter par Tom : nombre de personnes]', en: '[to be completed by Tom: number of people]' },
    moteur: { fr: '[à compléter par Tom]', en: '[to be completed by Tom]' },
    langage: { fr: '[à compléter par Tom]', en: '[to be completed by Tom]' },
    dates: { fr: '[à compléter par Tom : mois de début et de fin]', en: '[to be completed by Tom: start and end months]' },
    plateforme: { fr: '[à compléter par Tom]', en: '[to be completed by Tom]' },
    faits: { fr: '[à compléter par Tom : deux à quatre choses que tu as faites toi-même]', en: '[to be completed by Tom: two to four things you did yourself]' },
  },
];
