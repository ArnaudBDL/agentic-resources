import express, { type Express } from 'express';

import {
  errorHandler,
  notFoundHandler,
} from './middleware/error-handler';
import { createItemsRouter } from './routes/items.routes';

/**
 * Assemblage de l'application. L'ordre des middlewares compte :
 * parsing, routes, 404, puis le gestionnaire d'erreur en dernier.
 * Le démarrage du serveur (listen) vit hors de ce fichier, pour les tests.
 */
export function createApp(): Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '100kb' }));

  // Santé : publique, sans donnée, utilisée par les healthchecks.
  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/items', createItemsRouter());

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
