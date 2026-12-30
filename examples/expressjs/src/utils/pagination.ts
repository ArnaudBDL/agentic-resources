import type { Request } from 'express';

import type { Pagination } from '../types/http';

const DEFAULT_PER_PAGE = 20;
const MAX_PER_PAGE = 100;

/**
 * Parse page / perPage en les bornant : jamais de valeur négative,
 * jamais de page géante qui vide la base en une requête.
 */
export function parsePagination(req: Request): Pagination {
  const page = toPositiveInt(req.query.page, 1);
  const perPage = Math.min(
    MAX_PER_PAGE,
    toPositiveInt(req.query.perPage, DEFAULT_PER_PAGE),
  );
  return { page, perPage };
}

function toPositiveInt(value: unknown, fallback: number): number {
  const parsed = Number.parseInt(String(value ?? ''), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}
