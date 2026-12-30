'use strict';

// Point d'entrée d'exécution : charge la configuration et écoute.
// Aucune logique métier ici ; l'application vit dans src/app.js.

require('dotenv').config();

const app = require('./src/app');

const port = process.env.PORT;

if (!port) {
  console.error('Variable PORT manquante : voir .env.example');
  process.exit(1);
}

// À compléter selon le cadrage : vérifier les autres variables
// obligatoires et ouvrir la connexion à la base de données avant
// d'écouter, échouer avec un message clair si quelque chose manque.

app.listen(port, () => {
  console.log(`API en écoute sur le port ${port}`);
});
