import { Component, computed, input, output, signal } from '@angular/core';

export interface CarouselSlide {
  /** Identifiant stable, unique dans le carousel. */
  readonly id: string;
  readonly src: string;
  /** Texte alternatif ; vide seulement si l'image est décorative. */
  readonly alt: string;
  readonly caption?: string;
}

/**
 * Défilement d'images générique, navigable au clavier.
 *
 * Pas de défilement automatique : s'il devient nécessaire, ajouter
 * un bouton pause et respecter `prefers-reduced-motion`.
 * Flèches gauche/droite quand le carousel a le focus.
 *
 * Syntaxe signaux (`input()`/`output()`, `@for`) : à adapter à la
 * version choisie à l'interview d'initialisation si besoin.
 */
@Component({
  selector: 'app-carousel',
  standalone: true,
  templateUrl: './carousel.html',
  styleUrl: './carousel.scss',
})
export class Carousel {
  readonly slides = input<readonly CarouselSlide[]>([]);
  /** Nom accessible de l'ensemble, fourni par l'appelant. */
  readonly ariaLabel = input('');
  /** Libellés des boutons (à brancher sur la langue du projet). */
  readonly previousLabel = input('Précédent');
  readonly nextLabel = input('Suivant');
  readonly goToLabel = input('Aller à la slide');

  readonly slideChanged = output<number>();

  protected readonly index = signal(0);
  protected readonly total = computed(() => this.slides().length);

  protected previous(): void {
    this.goTo(this.index() - 1);
  }

  protected next(): void {
    this.goTo(this.index() + 1);
  }

  protected goTo(target: number): void {
    const total = this.total();
    if (total === 0) {
      return;
    }
    const nextIndex = ((target % total) + total) % total;
    if (nextIndex !== this.index()) {
      this.index.set(nextIndex);
      this.slideChanged.emit(nextIndex);
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.previous();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.next();
    }
  }
}
