// ============================================================
//  ??  FICHIER À MODIFIER CHAQUE SEMAINE
//  Pas de base de données : tu changes ce fichier sur GitHub
//  (bouton ?? "Edit") puis tu cliques sur "Commit changes".
//  Le site se met à jour tout seul en 1-2 minutes.
// ============================================================

const CONFIG = {
  nomEquipe: "The Legends",
  slogan: "Le match de la semaine, dans notre quartier",
  formspree: "https://formspree.io/f/xjyyjery"
};

// ?? Le joueur de la semaine (affiché tout en haut du site)
//  - numero : numéro du maillot
//  - photo  : optionnel. Mets une photo dans le dépôt (ex: "photos/amine.jpg")
//             et écris son chemin ici. Laisse "" pour afficher un maillot.
const MEILLEUR_JOUEUR = {
  nom: "Hazem",
  numero: 9,
  poste: "Attaquant",
  equipe: "Gagnante",
 // arrêt: 15,
//  passes: 4,
  note: 8.5,
 // phrase: "Quatre passes décisives et 5 buts : il a porté l'équipe toute la semaine.",
  photo: "hazem.png"
};

// ?? Le prochain match (format date : AAAA-MM-JJTHH:MM)
const MATCH = {
  date: "2026-12-02T20:30",
  lieu: "Terrain du Chatt mariem",
  adresse: "À côté de la mosquée / terrain en gazon artificiel ",
  adversaire: "Équipe A vs Équipe B",
  note: "Chaque joueur apporte 1 bouteille d'eau. Soyez à l'heure !"
};

// ? Joueurs convoqués (numero = numéro de maillot, facultatif)
const CONVOQUES = [
  { nom: "Mourad",   numero: 1,  poste: "Gardien",   equipe: "6.5" },
    { nom: "Walid",   numero: 12,  poste: "Gardien",   equipe: "6" },
  { nom: "Michliya",   poste: "Défenseur", equipe: "5.5" },
    { nom: "Bilel",  poste: "Défenseur", equipe: "7" },
  { nom: "Atef",   poste: "Défenseur",    equipe: "6" },
  { nom: "Majdi",     poste: "Défenseur", equipe: "6" },
   { nom: "Jawher",     poste: "Défenseur", equipe: "6.5" },
  { nom: "Ali",  poste: "Défenseur",   equipe: "6.5" },
  { nom: "Wajdi",     poste: "Défenseur", equipe: "6" },
  { nom: "Rami",    poste: "Milieu",    equipe: "6" },
  { nom: "Wassim",    poste: "Milieu",    equipe: "6.5" },
  { nom: "Amine",    poste: "Milieu", equipe: "6.6" },
  
   { nom: "Ghzaiel",    poste: "Milieu",    equipe: "6.5" },
  { nom: "Badis", poste: "Milieu",   equipe: "NC" },
 // { nom: "Haroun",    poste: "Attaquant", equipe: "6.6" },
  { nom: "Sedki",    poste: "Milieu",    equipe: "6.6" },
   { nom: "Hazem",    poste: "Attaquant",    equipe: "8.5" },
    { nom: "Oussema",    poste: "Attaquant", equipe: "7" },
     { nom: "Houssem",    poste: "Attaquant",    equipe: "NC" },
//  { nom: "Oussama",  poste: "Attaquant", equipe: "6.5" }
];

// ? Joueurs absents
const ABSENTS = [
  { nom: "Nsayer", raison: "Blessé " },
  { nom: "Haroun", raison: "Blessé " },
  { nom: "Safwen", raison: "Blessé " },
   { nom: "Derdouri", raison: "Y7awes " },
  { nom: "Kawa",  raison: "Mkarez min badis" }
];

// ???? Mur des bêtises (carton : "jaune" ou "rouge")
const BETISES = [
  { nom: "Jawher",   faute: "Jbed bina nhar el match", carton: "jaune", date: "2026-11-04"  },
    { nom: "Wajdi",   faute: "Jbed bina nhar el match", carton: "jaune", date: "2026-11-18"  },
  { nom: "Asfour",   faute: "Jbed bina nhar el match", carton: "jaune", date: "2026-11-18"  },

//  { nom: "Haroun",   faute: "Yakfer",                carton: "rouge", date: "2026-10-28" }
];
