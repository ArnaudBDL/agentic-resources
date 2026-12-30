'use strict';

// Middleware d'erreur central, branché en dernier dans app.js.
// Format stable : { error: { code, message, details? } }.
// Aucune stack ni détail interne dans la réponse ; le détail
// est journalisé côté serveur. Les erreurs levées par les
// services portent `status` (code HTTP) et `code` (code métier).

function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const code = err.code || 'INTERNAL_ERROR';

  if (status >= 500) {
    console.error(err);
  }

  const body = {
    error: {
      code,
      message:
        status >= 500
          ? 'Erreur interne.'
          : err.message || 'Erreur.',
    },
  };

  if (err.details) {
    body.error.details = err.details;
  }

  res.status(status).json(body);
}

module.exports = errorHandler;
