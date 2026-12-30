// Configuration de l'application.
// Valeurs sensibles ou propres à l'environnement : .env + dotenv.
// Aucun élément de configuration dans le fichier de démarrage.
require('dotenv').config();

module.exports = {
  // Environnement et écoute
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 3000,

  // Session (secret hors dépôt, jamais commité)
  sessionSecret: process.env.SESSION_SECRET,

  // Base de données (si le projet en a une)
  databaseUrl: process.env.DATABASE_URL || '',

  // E-mails : SMTP configurable, aucune donnée d'accès dans le projet.
  // Transport simulé en test (voir README) ; jamais de message
  // d'infrastructure affiché au visiteur.
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: process.env.SMTP_PORT || '',
    user: process.env.SMTP_USER || '',
    password: process.env.SMTP_PASSWORD || '',
    from: process.env.MAIL_FROM || '',
  },
};
