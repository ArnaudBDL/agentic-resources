// Démarrage seul : aucune configuration, aucune logique métier ici.
// La configuration vit dans config/ (valeurs via .env + dotenv).
const app = require('./app');
const config = require('../config/config');

app.listen(config.port, () =>
  console.log(`Écoute sur le port ${config.port}`));
