/** Types partagés de la couche HTTP. */

export interface AuthenticatedUser {
  readonly id: string;
  /** Login = adresse e-mail unique, comme sur toutes les stacks. */
  readonly email: string;
  readonly roles: readonly string[];
}

export interface Pagination {
  readonly page: number;
  readonly perPage: number;
}

export interface Paginated<T> {
  readonly data: readonly T[];
  readonly page: number;
  readonly perPage: number;
  readonly total: number;
}

// Étend la requête Express sans cast sauvage dans les contrôleurs.
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}
