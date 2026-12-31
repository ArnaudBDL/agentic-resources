// Parametres de connexion seulement : ce fichier n'ouvre
// jamais la connexion (voir src/ bootstrap/services).
// Variables partagees : verite dans app/.env (voir .env.dist).
module.exports = {
  host: process.env.DATABASE_HOST,
  port: process.env.DATABASE_PORT,
  name: process.env.DATABASE_NAME,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
};
