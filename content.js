/* ============================================================
   TOUT LE CONTENU DU CALENDRIER EST ICI.
   C'est le seul fichier à modifier pour changer les textes,
   les photos et les surprises.

   Pour chaque jour, on peut mettre (tout est facultatif) :
     titre   : le titre affiché en haut de la case ouverte
     message : le texte (une ligne vide = nouveau paragraphe)
     photo   : le nom d'un fichier placé dans le dossier "photos"
     legende : une petite phrase sous la photo
     rdv     : une annonce de date -> { quand: "...", ou: "...", details: "..." }
     lien    : un bouton -> { texte: "...", url: "https://..." }
   ============================================================ */
const CALENDRIER = {
  config: {
    annee: 2026,
    prenom: "nineybaby",                     // son prénom (ou surnom), affiché en haut
    titre: "Notre calendrier de l'avent",
    sousTitre: "Une petite surprise chaque jour jusqu'à Noël.",
    signature: "Fait avec amour par alexischeri",     // en bas de page
    fuseau: "Europe/Paris",            // les cases s'ouvrent à minuit dans ce fuseau
    codeApercu: "TEST"           // code secret pour tout voir à l'avance (voir LISEZ-MOI)
  },

  jours: {
    1:  { titre: "Pour bien commencer décembre", photo: "coloriage.svg", message: "Pour bien commencer le mois de décembre, un petit cadeau pour occuper tes soirées.\n\nTu peux ouvrir ton paquet !" },
    2:  { titre: "Bon courage bby", message: "Bon courage pour les deux prochains jours bby <333\n\nJe t'aime fort et t'es la plus forte." },
    3:  { titre: "Donne tout aujourd'hui", message: "Allez, donne tout aujourd'hui !\n\nOn s'appelle ce soir, je te fais pleinssss de bisous." },
    4:  { titre: "Bon week-end mon coeurrrr", message: "Bravo pour la semaine, t'es la plus forte !\n\nRepose-toi bien ce soir. J'pense fort à toi, tu me manquessss." }, 5:  { titre: "Je t'aime mon cœur", photo: "ski-coeur.jpg", message: "Tellement hâte de skier avec toi <333333" },
    6:  { titre: "Bon dimanche bbyyyy", photo: "dimanche.jpg", message: "Trop hâte de rentrer pour te voir, tu me manquessss." },
    7:  { titre: "I'm BACKKKK", message: "Dîner de ton choix quand ça t'arrange cette semaine." },
    8:  { titre: "Plein de gros bisous", message: "Plein de gros bisous mon cœur.\n\nTrop hâte de passer mercredi avec toi !" },
    9:  { titre: "Cadeau à déballer", message: "Aujourd'hui, un cadeau à déballer !\n\nJ'espère qu'il te fera plaisir. On va bien s'amuser." },
    10: { titre: "La plus belle du monde", message: "T'es la plus belle du monde.\n\nJe t'aime fort." },
    11: { titre: "Date avec mon bébé d'amour", message: "Ce soir, date avec mon bébé d'amour !", rdv: { quand: "Vendredi 11 décembre", ou: "Ciné + resto" } },
    12: { titre: "Le plus heureux du monde", message: "Je suis le plus heureux du monde quand je me réveille avec toi à côté." },
    13: { titre: "Bon dimanche mon cœur", message: "Bon dimanche mon cœur, bon courage dans ton travail <3\n\nTrop hâte de venir te voir lundi !" },
    14: {}, 15: {}, 16: {}, 17: {},
    18: { titre: "Cinéma", message: "[BROUILLON, À FINALISER : film provisoire, cinéma et heure à choisir]", rdv: { quand: "Vendredi 18 décembre", details: "Avengers: Doomsday" } },
    19: {}, 20: {}, 21: {}, 22: {},
    23: { titre: "C'est aujourd'hui !", photo: "moguiz-coucou.png", legende: "Affiche du spectacle Coucou ! de Moguiz", message: "Moguiz et son golden !!!", rdv: { quand: "Mercredi 23 décembre, 20h", ou: "Théâtre des Bouffes Parisiens", details: "Spectacle « Coucou » de Moguiz" } },
    24: {}
  }
};
