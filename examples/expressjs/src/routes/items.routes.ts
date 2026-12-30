import { Router } from 'express';

import { ItemsController } from '../controllers/items.controller';
import { requireAuth } from '../middleware/require-auth';
import { InMemoryItemsRepository } from '../repositories/items.repository';
import { ItemsService } from '../services/items.service';

/**
 * Surface de l'API en un coup d'œil.
 * Toutes les routes items exigent une authentification.
 */
export function createItemsRouter(): Router {
  const controller = new ItemsController(
    new ItemsService(new InMemoryItemsRepository()),
  );

  const router = Router();
  router.use(requireAuth);
  router.get('/', controller.list);
  router.post('/', controller.create);
  router.get('/:id', controller.getById);
  router.put('/:id', controller.update);
  router.delete('/:id', controller.delete);
  return router;
}
