/**
 * Erreur API typée : le seul moyen de faire échouer une requête.
 * Le middleware d'erreur central la traduit en JSON uniforme.
 */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: Record<string, readonly string[]>;

  constructor(
    status: number,
    code: string,
    message: string,
    details?: Record<string, readonly string[]>,
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }

  static unauthorized(message = 'Authentification requise.'): ApiError {
    return new ApiError(401, 'unauthorized', message);
  }

  static forbidden(message = 'Accès refusé.'): ApiError {
    return new ApiError(403, 'forbidden', message);
  }

  static notFound(resource = 'Ressource'): ApiError {
    return new ApiError(404, 'not_found', `${resource} introuvable.`);
  }

  static validation(
    details: Record<string, readonly string[]>,
  ): ApiError {
    return new ApiError(422, 'validation_error', 'Données invalides.', details);
  }
}
