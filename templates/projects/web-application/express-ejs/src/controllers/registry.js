// Registre des controleurs : resout les chaines
// "domaine.action" du tableau de routage. Un fichier de
// controleur par domaine, site et admin separes.

const controllers = {
  "homepage.index": require("./site/homepage").index,
  "dashboard.index": require("./admin/dashboard").index,
  "seo.sitemap": require("./site/seo").sitemap,
  "seo.robots": require("./site/seo").robots,
};

// Resout une reference "domaine.action" ou echoue explicitement.
function resolve(reference) {
  const handler = controllers[reference];
  if (!handler) {
    throw new Error(`Controleur inconnu dans config/routes : ${reference}`);
  }
  return handler;
}

module.exports = { resolve };
