// Controleur du domaine dashboard, surface admin.

// Tableau de bord d'administration.
function index(req, res) {
  res.render("pages/admin/dashboard/dashboard", { title: "Administration" });
}

module.exports = { index };
