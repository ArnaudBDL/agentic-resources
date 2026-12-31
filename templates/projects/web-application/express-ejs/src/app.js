// Assemblage de l'application Express (exportée, sans écoute).
const express = require('express');
const session = require('express-session');
const path = require('node:path');

const config = require('../config/config');
const registerRoutes = require('../config/routes');

const app = express();

// Vues serveur : EJS ou HTML se choisit à l'initialisation.
// Ici EJS ; découpage imposé views/components/<composant>/,
// pages/site/<page>/, pages/admin/<page>/, pages/errors/,
// layouts/site/, layouts/admin/.
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

// Corps de requête et fichiers servis (public/ = compilé uniquement)
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public')));

// Sessions : cookie httpOnly, sameSite=lax, secure en production
app.use(session({
  secret: config.sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.env === 'production',
  },
}));

// Messages flash -> toast : consommés une fois, exposés aux vues
app.use((req, res, next) => {
  res.locals.flash = req.session.flash || null;
  delete req.session.flash;
  next();
});

// TODO CSRF (bloquant avant production) : vérifier un jeton par session
// sur toutes les requêtes POST/PUT/DELETE et l'injecter dans les formulaires.

// Routes (config/routes.js : navigation vérifiable en un fichier)
registerRoutes(app);

// Erreurs : message public neutre, détail dans les logs seulement
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('pages/errors/error', { title: 'Erreur' });
});

module.exports = app;
