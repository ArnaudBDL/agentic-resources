import type { NextFunction, Request, Response } from 'express';

import type { ItemsService } from '../services/items.service';
import { ApiError } from '../utils/api-error';
import { parsePagination } from '../utils/pagination';

/**
 * Contrôleur mince : lit la requête, appelle le service, répond.
 * Aucune règle métier ici, aucune erreur formatée à la main.
 */
export class ItemsController {
  constructor(private readonly service: ItemsService) {}

  list = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.service.list(
        requireUser(req),
        parsePagination(req),
      );
      res.json(result);
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      res.json(await this.service.getById(requireUser(req), req.params.id));
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const item = await this.service.create(requireUser(req), req.body);
      res.status(201).location(`/items/${item.id}`).json(item);
    } catch (error) {
      next(error);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      res.json(
        await this.service.update(requireUser(req), req.params.id, req.body),
      );
    } catch (error) {
      next(error);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await this.service.delete(requireUser(req), req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}

/** requireAuth est passé avant : absence d'utilisateur = bug, pas un cas. */
function requireUser(req: Request) {
  if (!req.user) {
    throw ApiError.unauthorized();
  }
  return req.user;
}
