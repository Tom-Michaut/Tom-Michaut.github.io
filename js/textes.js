// Textes du site en français et en anglais. Les projets sont dans js/projets.js.
// Le français est aussi écrit dans les pages HTML : changer les deux ensemble.
const TEXTES = {
  'meta.titre': { fr: 'Tom Michaut, Gameplay Programmer', en: 'Tom Michaut, Gameplay Programmer' },
  'meta.description': {
    fr: 'Portfolio de Tom Michaut, étudiant à Isart Digital. Recherche un stage ou une alternance en gameplay programming, du 1er février au 30 avril 2027.',
    en: 'Portfolio of Tom Michaut, student at Isart Digital. Looking for an internship or work-study placement in gameplay programming, 1 February to 30 April 2027.',
  },
  'titre.jeux': { fr: 'Jeux, Tom Michaut', en: 'Games, Tom Michaut' },
  'titre.prototypes': { fr: 'Prototypes, Tom Michaut', en: 'Prototypes, Tom Michaut' },
  'titre.apropos': { fr: 'À propos, Tom Michaut', en: 'About me, Tom Michaut' },
  'titre.erreur': { fr: 'Page introuvable, Tom Michaut', en: 'Page not found, Tom Michaut' },

  'nav.evitement': { fr: 'Aller au contenu', en: 'Skip to content' },
  'nav.jeux': { fr: 'Jeux', en: 'Games' },
  'nav.prototypes': { fr: 'Prototypes', en: 'Prototypes' },
  'nav.apropos': { fr: 'À propos', en: 'About me' },
  'nav.contact': { fr: 'Me contacter', en: 'Contact me' },
  'nav.retourHaut': { fr: 'Retour en haut', en: 'Back to top' },
  // Le bouton de langue s'annonce dans la langue vers laquelle il fait passer.
  'langue.changer': { fr: 'Switch to English', en: 'Passer en français' },
  'theme.versClair': { fr: 'Passer au thème clair', en: 'Switch to light theme' },
  'theme.versSombre': { fr: 'Passer au thème sombre', en: 'Switch to dark theme' },

  'accueil.qui': {
    fr: 'Je suis étudiant en 3e année de Game Design & Programming à Isart Digital, à Paris.',
    en: "I'm a third-year Game Design & Programming student at Isart Digital in Paris.",
  },
  'accueil.recherche': {
    fr: 'Je cherche un stage ou une alternance en gameplay programming, de 2 à 3 mois, entre le 1er février et le 30 avril 2027.',
    en: "I'm looking for a 2 to 3 month internship or work-study placement in gameplay programming, between 1 February and 30 April 2027.",
  },
  'accueil.site': {
    fr: "Vous trouverez ici les jeux sur lesquels j'ai travaillé et ce que j'y ai fait.",
    en: "Here you'll find the games I've worked on and what I did on each one.",
  },
  'accueil.pourquoi': {
    fr: '[à compléter par Tom : une phrase, pourquoi le gameplay programming]',
    en: '[to be completed by Tom: one sentence, why gameplay programming]',
  },
  'accueil.voirProjets': { fr: 'Voir les projets', en: 'View projects' },

  'projets.titre': { fr: 'Projets', en: 'Projects' },
  'projets.role': { fr: 'Rôle', en: 'Role' },
  'projets.equipe': { fr: 'Équipe', en: 'Team' },
  'projets.moteur': { fr: 'Moteur', en: 'Engine' },
  'projets.langage': { fr: 'Langage', en: 'Language' },
  'projets.dates': { fr: 'Dates', en: 'Dates' },
  'projets.plateforme': { fr: 'Plateforme', en: 'Platform' },
  'projets.fait': { fr: "Ce que j'ai fait", en: 'What I did' },
  'projets.image': { fr: '[à compléter : image]', en: '[to be completed: image]' },
  'projets.media': { fr: '[à compléter : image et vidéo]', en: '[to be completed: image and video]' },
  'prototypes.aCompleter': {
    fr: '[à compléter par Tom : les prototypes à montrer]',
    en: '[to be completed by Tom: the prototypes to show]',
  },

  'parcours.titre': { fr: 'Parcours', en: 'Experience' },
  'parcours.experience': { fr: 'Expérience professionnelle', en: 'Work experience' },
  'parcours.formation': { fr: 'Formation', en: 'Education' },
  'oneria.poste': {
    fr: 'Game Designer et Game Programmer, stage chez Oneria',
    en: 'Game Designer and Game Programmer, internship at Oneria',
  },
  'oneria.dates': { fr: 'Juin à septembre 2026', en: 'June to September 2026' },
  'oneria.fait1': {
    fr: "Rédaction d'un game design document (GDD) complet pour la conception d'un projet",
    en: 'Wrote a complete game design document (GDD) for a project',
  },
  'oneria.fait2': {
    fr: 'Système de dégâts localisés en multijoueur',
    en: 'Localised damage system for multiplayer',
  },
  'isart.cursus': {
    fr: 'Mastère Game Design et Programming de jeux vidéo, 3e année sur 5',
    en: 'Video Game Design & Programming, year 3 of a 5-year programme',
  },
  'isart.dates': { fr: 'Depuis septembre 2024', en: 'Since September 2024' },
  'bac.diplome': {
    fr: 'Baccalauréat général, mention Assez Bien',
    en: 'French general Baccalaureate (high school diploma), with honours (Assez Bien)',
  },
  'bac.specialites': { fr: 'Mathématiques et physique-chimie', en: 'Mathematics, physics and chemistry' },

  'competences.titre': { fr: 'Compétences', en: 'Skills' },
  'competences.langages': { fr: 'Langages', en: 'Programming' },
  'competences.csharp': {
    fr: "C# : Marrow, Euclid's Paradox, Brake Point",
    en: "C#: Marrow, Euclid's Paradox, Brake Point",
  },
  'competences.moteurs': { fr: 'Moteurs', en: 'Engines' },
  'competences.unity': { fr: 'Unity : Marrow', en: 'Unity: Marrow' },
  'competences.godot': {
    fr: "Godot : Euclid's Paradox, Brake Point",
    en: "Godot: Euclid's Paradox, Brake Point",
  },
  'competences.conception': { fr: 'Conception', en: 'Design' },
  'competences.design': { fr: 'Game design et level design', en: 'Game design and level design' },
  'competences.gdd': {
    fr: 'Rédaction de game design document (GDD)',
    en: 'Writing game design documents (GDD)',
  },
  'competences.outils': { fr: 'Outils', en: 'Tools' },
  'competences.langues': { fr: 'Langues', en: 'Languages' },
  'competences.francais': { fr: 'Français : langue maternelle', en: 'French: native' },
  'competences.anglais': { fr: 'Anglais : B2', en: 'English: B2' },

  'interets.titre': { fr: "Centres d'intérêt", en: 'Interests' },
  'interets.guitare': { fr: 'Guitare depuis 9 ans', en: 'Guitar for 9 years' },
  'interets.musculation': { fr: 'Musculation depuis 3 ans', en: 'Weight training for 3 years' },
  'interets.jeux': {
    fr: 'Jouer à des jeux vidéo et en concevoir',
    en: 'Playing and designing video games',
  },

  'contact.titre': { fr: 'Contact', en: 'Contact' },
  'contact.intro': {
    fr: 'Pour un stage ou une alternance, écrivez-moi par e-mail ou sur LinkedIn.',
    en: 'For an internship or work-study placement, write to me by email or on LinkedIn.',
  },
  'contact.introFormulaire': {
    fr: 'Pour un stage ou une alternance, écrivez-moi avec ce formulaire, par e-mail ou sur LinkedIn.',
    en: 'For an internship or work-study placement, write to me using this form, by email or on LinkedIn.',
  },
  'contact.sansEnvoi': {
    fr: "Le formulaire n'envoie pas encore les messages. Écrivez-moi à tom2007michaut@gmail.com.",
    en: "The form doesn't send messages yet. Email me at tom2007michaut@gmail.com.",
  },
  'contact.nom': { fr: 'Nom', en: 'Name' },
  'contact.nomAide': { fr: 'Votre nom', en: 'Your name' },
  'contact.nomErreur': { fr: 'Indiquez votre nom.', en: 'Please enter your name.' },
  'contact.email': { fr: 'Email', en: 'Email' },
  'contact.emailAide': { fr: 'Votre adresse e-mail', en: 'Your email address' },
  'contact.emailErreur': {
    fr: 'Indiquez une adresse e-mail valide.',
    en: 'Please enter a valid email address.',
  },
  'contact.message': { fr: 'Message', en: 'Message' },
  'contact.messageAide': { fr: 'Votre message', en: 'Your message' },
  'contact.messageErreur': { fr: 'Écrivez votre message.', en: 'Please write a message.' },
  'contact.envoyer': { fr: 'Envoyer le message', en: 'Send message' },
  'contact.envoi': { fr: 'Envoi en cours…', en: 'Sending…' },
  'contact.succes': {
    fr: "Message envoyé. Je vous répondrai à l'adresse e-mail indiquée.",
    en: "Message sent. I'll reply to the email address you gave.",
  },
  'contact.erreur': {
    fr: "Le message n'a pas pu être envoyé. Réessayez, ou écrivez-moi à tom2007michaut@gmail.com.",
    en: "Your message couldn't be sent. Please try again, or email me at tom2007michaut@gmail.com.",
  },
  'contact.mentionUsage': {
    fr: '[à compléter par Tom : à quoi servent les informations envoyées]',
    en: '[to be completed by Tom: what the information you send is used for]',
  },
  'contact.mentionService': {
    fr: 'Votre message passe par le service Web3Forms.',
    en: 'Your message goes through the Web3Forms service.',
  },
  'contact.mail': { fr: "M'écrire par e-mail", en: 'Email me' },
  'contact.mailObjet': {
    fr: 'Stage ou alternance en gameplay programming',
    en: 'Gameplay programming internship or work-study placement',
  },
  'contact.mailCorps': {
    fr: "Bonjour Tom,\r\n\r\nJ'ai vu votre portfolio et je souhaite échanger avec vous.\r\n\r\nEntreprise :\r\nPoste :\r\n\r\nCordialement,",
    en: "Hello Tom,\r\n\r\nI've seen your portfolio and I'd like to talk with you.\r\n\r\nCompany:\r\nPosition:\r\n\r\nBest regards,",
  },
  'contact.linkedin': { fr: 'Voir mon profil LinkedIn', en: 'View my LinkedIn profile' },

  'erreur.titre': { fr: 'Page introuvable', en: 'Page not found' },
  'erreur.texte': {
    fr: 'Cette adresse ne mène à aucune page du site.',
    en: "There's no page at this address.",
  },
  'erreur.bouton': { fr: "Retour à l'accueil", en: 'Back to home' },
};
