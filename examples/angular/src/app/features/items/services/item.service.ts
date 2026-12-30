import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

import { Item, ItemPayload, PaginatedItems } from '../models/item.model';

/**
 * Accès HTTP de la feature, et rien d'autre : pas d'état, pas d'UI.
 * L'URL de base vient de la configuration du projet (configs/).
 */
@Injectable({ providedIn: 'root' })
export class ItemService {
  private readonly http = inject(HttpClient);
  // Placeholder : remplacer par la valeur de configs/ du projet créé.
  private readonly baseUrl = '<api-base-url>/items';

  list(page = 1, perPage = 20): Observable<PaginatedItems> {
    const params = new HttpParams()
      .set('page', page)
      .set('perPage', perPage);
    return this.http
      .get<PaginatedItems>(this.baseUrl, { params })
      .pipe(catchError((error) => this.toDisplayError(error)));
  }

  getById(id: string): Observable<Item> {
    return this.http
      .get<Item>(`${this.baseUrl}/${encodeURIComponent(id)}`)
      .pipe(catchError((error) => this.toDisplayError(error)));
  }

  create(payload: ItemPayload): Observable<Item> {
    return this.http
      .post<Item>(this.baseUrl, payload)
      .pipe(catchError((error) => this.toDisplayError(error)));
  }

  update(id: string, payload: ItemPayload): Observable<Item> {
    return this.http
      .put<Item>(`${this.baseUrl}/${encodeURIComponent(id)}`, payload)
      .pipe(catchError((error) => this.toDisplayError(error)));
  }

  /** Erreur technique -> message affichable, sans détail interne. */
  private toDisplayError(error: unknown): Observable<never> {
    console.error('ItemService', error);
    return throwError(
      () => new Error('Les items sont momentanément indisponibles.'),
    );
  }
}
