/** Vocabulaire métier de la feature. Aucune dépendance Angular ici. */

export type ItemStatus = 'draft' | 'published' | 'archived';

export interface Item {
  readonly id: string;
  readonly name: string;
  readonly description: string | null;
  readonly status: ItemStatus;
  readonly createdAt: string; // ISO 8601, formaté à l'affichage
  readonly updatedAt: string;
}

/** Payload de création / édition : jamais l'entité complète. */
export interface ItemPayload {
  readonly name: string;
  readonly description: string | null;
  readonly status: ItemStatus;
}

/** Réponse paginée de l'API (contrat REST de la bibliothèque). */
export interface PaginatedItems {
  readonly data: readonly Item[];
  readonly page: number;
  readonly perPage: number;
  readonly total: number;
}

export const ITEM_STATUS_LABELS: Record<ItemStatus, string> = {
  draft: 'Brouillon',
  published: 'Publié',
  archived: 'Archivé',
};
