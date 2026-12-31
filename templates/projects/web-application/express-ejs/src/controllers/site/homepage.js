// Controleur du domaine homepage, surface site.

// Page d'accueil publique.
function index(req, res) {
  res.render("pages/site/homepage/homepage", { title: "Accueil" });
}

module.exports = { index };
