// Parametres d'envoi seulement, si e-mails. Aucune donnee
// d'acces dans le projet : SMTP configurable par
// l'environnement, transport simule pour les tests.
module.exports = {
  host: process.env.MAILER_HOST,
  port: process.env.MAILER_PORT,
  from: process.env.MAILER_FROM,
};
