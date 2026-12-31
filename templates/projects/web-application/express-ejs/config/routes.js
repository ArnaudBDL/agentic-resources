// Tableau declaratif de routage : toute la navigation se verifie ici.
// Aucune fonction de branchement dans config/ : l'adaptateur
// src/routing/ lit ce tableau et branche Express. La reference
// controleur est une chaine "domaine.action", resolue par le
// registre src/controllers/registry.js. Meme nom de domaine dans
// routes, controleur, service, modele et vues.

module.exports = [
  {
    method: "GET",
    path: "/",
    name: "homepage.index",
    surface: "site",
    guards: [],
    controller: "homepage.index",
  },
  {
    method: "GET",
    path: "/admin",
    name: "dashboard.index",
    surface: "admin",
    // A proteger par l'authentification/autorisation du projet.
    guards: ["auth", "admin"],
    controller: "dashboard.index",
  },
];
