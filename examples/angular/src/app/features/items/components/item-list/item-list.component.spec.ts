import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { ItemListComponent } from './item-list.component';

/** Exemple de test : états vide et erreur, API simulée. Non exécuté ici. */
describe('ItemListComponent', () => {
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemListComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('affiche un état vide quand l’API ne renvoie rien', () => {
    const fixture = TestBed.createComponent(ItemListComponent);
    fixture.detectChanges();

    httpMock
      .expectOne((req) => req.url.endsWith('/items'))
      .flush({ data: [], page: 1, perPage: 20, total: 0 });
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Aucun item');
  });

  it('affiche un message générique en cas d’erreur API', () => {
    const fixture = TestBed.createComponent(ItemListComponent);
    fixture.detectChanges();

    httpMock
      .expectOne((req) => req.url.endsWith('/items'))
      .flush('boom', { status: 500, statusText: 'Server Error' });
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      'momentanément indisponibles',
    );
  });
});
