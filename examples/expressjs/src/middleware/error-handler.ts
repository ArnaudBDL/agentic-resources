import type { NextFunction, Request, Response } from 'express';

import { ApiError } from '../utils/api-error';

/**
 * Dernier middleware : toute erreur devient le même format JSON.
 * { "error": { "code": "…", "message": "…", "details": { … } } }
 * En production, aucune stack ni message interne ne sort.
 */
export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (error instanceof ApiError) {
    res.status(error.status).json({
      error: {
        code: error.code,
        message: error.message,
        ...(error.details ? { details: error.details } : {}),
      },
    });
    return;
  }

  // Erreur inattendue : journaliser côté serveur, réponse générique.
  console.error(error);
  res.status(500).json({
    error: {
      code: 'internal_error',
      message: 'Une erreur interne est survenue.',
    },
  });
}

/** 404 pour toute route inconnue, même format que le reste. */
export function notFoundHandler(
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  res.status(404).json({
    error: { code: 'not_found', message: 'Route introuvable.' },
  });
}
