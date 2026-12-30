// Routage de l'application : toute la navigation se vérifie ici.
// Chaque fonctionnalité porte le même nom de domaine d'une couche à
// l'autre (routes, contrôleur, service, vues) pour rester localisable.

// Pages publiques (views/pages/site/)
function registerSiteRoutes(app) {
  app.get('/', (req, res) =>
    res.render('pages/site/homepage/homepage', { title: 'Accueil' }));
}

// Pages d'administration (views/pages/admin/)
// À ne garder que si l'admin est retenue à l'initialisation, et à
// protéger par l'authentification/autorisation du projet.
function registerAdminRoutes(app) {
  app.get('/admin', (req, res) =>
    res.render('pages/admin/dashboard/dashboard', { title: 'Administration' }));
}

// Branchement des routes sur l'application
module.exports = function registerRoutes(app) {
  registerSiteRoutes(app);
  registerAdminRoutes(app);
};
