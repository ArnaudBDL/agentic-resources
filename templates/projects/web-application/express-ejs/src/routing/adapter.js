// Adaptateur de routage : lit le tableau declaratif
// config/routes.js et branche Express. L'execution vit ici,
// dans src/, jamais dans config/.

const routes = require("../../config/routes");
const registry = require("../controllers/registry");

// Branche chaque entree du tableau sur l'application.
function registerRoutes(app) {
  for (const route of routes) {
    const handler = registry.resolve(route.controller);
    app[route.method.toLowerCase()](route.path, handler);
  }
}

module.exports = registerRoutes;
