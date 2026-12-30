import type { AuthenticatedUser, Paginated, Pagination } from '../types/http';
import { ApiError } from '../utils/api-error';
import type {
  Item,
  ItemInput,
  ItemsRepository,
} from '../repositories/items.repository';

const STATUSES = ['draft', 'published', 'archived'] as const;

/**
 * Règles métier : validation, propriété, existence.
 * Ne connaît ni Express ni le format HTTP des réponses.
 */
export class ItemsService {
  constructor(private readonly repository: ItemsRepository) {}

  list(user: AuthenticatedUser, pagination: Pagination): Promise<Paginated<Item>> {
    return this.repository.list(user.id, pagination);
  }

  async getById(user: AuthenticatedUser, id: string): Promise<Item> {
    const item = await this.repository.findById(id);
    // Même réponse si l'item n'existe pas ou appartient à un autre :
    // ne pas révéler l'existence des données d'autrui.
    if (!item || item.ownerId !== user.id) {
      throw ApiError.notFound('Item');
    }
    return item;
  }

  create(user: AuthenticatedUser, body: unknown): Promise<Item> {
    return this.repository.create(user.id, validateItemInput(body));
  }

  async update(
    user: AuthenticatedUser,
    id: string,
    body: unknown,
  ): Promise<Item> {
    await this.getById(user, id);
    const updated = await this.repository.update(id, validateItemInput(body));
    if (!updated) {
      throw ApiError.notFound('Item');
    }
    return updated;
  }

  async delete(user: AuthenticatedUser, id: string): Promise<void> {
    await this.getById(user, id);
    await this.repository.delete(id);
  }
}

/** Validation explicite : erreurs par champ, format du contrat API. */
function validateItemInput(body: unknown): ItemInput {
  const input = (body ?? {}) as Record<string, unknown>;
  const details: Record<string, string[]> = {};

  const name = typeof input.name === 'string' ? input.name.trim() : '';
  if (name.length === 0) {
    details.name = ['Le nom est requis.'];
  } else if (name.length > 120) {
    details.name = ['Le nom fait 120 caractères maximum.'];
  }

  let description: string | null = null;
  if (input.description !== undefined && input.description !== null) {
    if (typeof input.description !== 'string' || input.description.length > 2000) {
      details.description = ['Description invalide (2000 caractères maximum).'];
    } else {
      description = input.description.trim() || null;
    }
  }

  const status = input.status ?? 'draft';
  if (!STATUSES.includes(status as (typeof STATUSES)[number])) {
    details.status = [`Statut attendu : ${STATUSES.join(', ')}.`];
  }

  if (Object.keys(details).length > 0) {
    throw ApiError.validation(details);
  }

  return { name, description, status: status as ItemInput['status'] };
}
