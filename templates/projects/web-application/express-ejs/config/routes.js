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
    // SEO/GEO : generes depuis ce tableau et le catalogue en base,
    // jamais de fichier statique qui vieillit.
    method: "GET",
    path: "/sitemap.xml",
    name: "seo.sitemap",
    surface: "site",
    guards: [],
    controller: "seo.sitemap",
  },
  {
    method: "GET",
    path: "/robots.txt",
    name: "seo.robots",
    surface: "site",
    guards: [],
    controller: "seo.robots",
  },
  {
    // Manager = acces metier limite (quotidien), meme espace que
    // l'admin, menus filtres par permission, controle serveur.
    // Question regroupee a l'initialisation si le brief est muet :
    // admin seule ou admin + manager (BOOTSTRAP question 6).
    method: "GET",
    path: "/manager",
    name: "dashboard.manager",
    surface: "admin",
    guards: ["auth", "manager"],
    controller: "dashboard.index",
  },
  {
    // Admin = administration globale, acces complet.
    method: "GET",
    path: "/admin",
    name: "dashboard.index",
    surface: "admin",
    // A proteger par l'authentification/autorisation du projet.
    guards: ["auth", "admin"],
    controller: "dashboard.index",
  },
];
