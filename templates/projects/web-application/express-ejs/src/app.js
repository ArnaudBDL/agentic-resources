const express = require('express');
const session = require('express-session');
const path = require('node:path');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-only-change-me',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' },
}));

// Flash -> toast : consommé une fois, exposé aux vues.
app.use((req, res, next) => {
  res.locals.flash = req.session.flash || null;
  delete req.session.flash;
  next();
});

// TODO CSRF (bloquant avant production) : vérifier un jeton par session
// sur toutes les requêtes POST/PUT/DELETE et l'injecter dans les formulaires.

app.get('/', (req, res) => res.render('pages/home', { title: 'Accueil' }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('pages/error', { title: 'Erreur' });
});

module.exports = app;
