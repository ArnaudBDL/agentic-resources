import { randomUUID } from 'node:crypto';

import type { Paginated, Pagination } from '../types/http';

export type ItemStatus = 'draft' | 'published' | 'archived';

export interface Item {
  readonly id: string;
  readonly name: string;
  readonly description: string | null;
  readonly status: ItemStatus;
  readonly ownerId: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface ItemInput {
  readonly name: string;
  readonly description: string | null;
  readonly status: ItemStatus;
}

/**
 * Point de branchement persistance. Cet exemple est en mémoire ;
 * un projet créé branche sa base de données derrière la même interface.
 */
export interface ItemsRepository {
  list(ownerId: string, pagination: Pagination): Promise<Paginated<Item>>;
  findById(id: string): Promise<Item | null>;
  create(ownerId: string, input: ItemInput): Promise<Item>;
  update(id: string, input: ItemInput): Promise<Item | null>;
  delete(id: string): Promise<boolean>;
}

export class InMemoryItemsRepository implements ItemsRepository {
  private readonly items = new Map<string, Item>();

  async list(
    ownerId: string,
    { page, perPage }: Pagination,
  ): Promise<Paginated<Item>> {
    const owned = [...this.items.values()]
      .filter((item) => item.ownerId === ownerId)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    const start = (page - 1) * perPage;
    return {
      data: owned.slice(start, start + perPage),
      page,
      perPage,
      total: owned.length,
    };
  }

  async findById(id: string): Promise<Item | null> {
    return this.items.get(id) ?? null;
  }

  async create(ownerId: string, input: ItemInput): Promise<Item> {
    const now = new Date().toISOString();
    const item: Item = {
      id: randomUUID(),
      ...input,
      ownerId,
      createdAt: now,
      updatedAt: now,
    };
    this.items.set(item.id, item);
    return item;
  }

  async update(id: string, input: ItemInput): Promise<Item | null> {
    const existing = this.items.get(id);
    if (!existing) {
      return null;
    }
    const updated: Item = {
      ...existing,
      ...input,
      updatedAt: new Date().toISOString(),
    };
    this.items.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.items.delete(id);
  }
}
