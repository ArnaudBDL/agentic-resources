// Assemblage de l'application Express (exportée, sans écoute).
const express = require('express');
const session = require('express-session');
const path = require('node:path');

const config = require('../config/config');
const registerRoutes = require('../config/routes');

const app = express();
app.disable('x-powered-by');
// Derriere un reverse proxy de confiance seulement (production) :
// app.set('trust proxy', 1);

// En-tetes de securite imposes des le squelette (convention
// security.md) : CSP restrictive a ajuster aux sources reelles,
// anti-iframe, referrer, nosniff ; HSTS en production (HTTPS).
// Bibliotheque type helmet possible a l'initialisation, memes
// en-tetes exiges dans tous les cas.
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy',
    "default-src 'self'; img-src 'self' data:; " +
    "style-src 'self'; script-src 'self'; frame-ancestors 'none'");
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (config.env === 'production') {
    res.setHeader('Strict-Transport-Security',
      'max-age=31536000; includeSubDomains');
  }
  next();
});

// Vues serveur : EJS ou HTML se choisit à l'initialisation.
// Ici EJS ; découpage imposé views/components/<composant>/,
// pages/site/<page>/, pages/admin/<page>/, pages/errors/,
// layouts/site/, layouts/admin/.
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

// Corps de requête et fichiers servis (public/ = compilé uniquement)
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public')));

// Sessions durcies : cookie httpOnly, sameSite=lax, secure en
// production, duree bornee, nom neutre. A la connexion : regenerer
// l'identifiant de session ; appareils connectes listables et
// revocables, alerte nouvelle connexion par e-mail (conventions
// security.md et identity/authentication.md).
app.use(session({
  name: 'session',
  secret: config.sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.env === 'production',
    maxAge: 1000 * 60 * 60 * 24 * 7,
  },
}));

// TODO rate limit / anti-bot (socle impose si comptes ou
// formulaires publics) : limiter connexion, inscription, reset
// mot de passe et endpoints sensibles par IP + compte, reponse
// neutre sans reveler l'existence d'un compte.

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
