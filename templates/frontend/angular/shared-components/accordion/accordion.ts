import { Component, input, output, signal } from '@angular/core';

export interface AccordionItem {
  /** Identifiant stable, unique dans l'accordéon (sert aux aria-*). */
  readonly id: string;
  readonly title: string;
  readonly content: string;
}

export interface AccordionToggle {
  readonly id: string;
  readonly open: boolean;
}

/**
 * Panneaux dépliables génériques.
 *
 * Un seul panneau ouvert par défaut (`allowMultiple` pour en
 * ouvrir plusieurs). Clavier : flèches haut/bas entre en-têtes,
 * Home/End pour le premier/dernier ; Entrée/Espace sont natifs
 * au bouton.
 *
 * Syntaxe signaux (`input()`/`output()`, `@for`) : à adapter à la
 * version choisie à l'interview d'initialisation si besoin.
 */
@Component({
  selector: 'app-accordion',
  standalone: true,
  templateUrl: './accordion.html',
  styleUrl: './accordion.scss',
})
export class Accordion {
  readonly items = input<readonly AccordionItem[]>([]);
  readonly allowMultiple = input(false);

  readonly toggled = output<AccordionToggle>();

  protected readonly openIds = signal<ReadonlySet<string>>(new Set());

  protected isOpen(id: string): boolean {
    return this.openIds().has(id);
  }

  protected toggle(id: string): void {
    const next = new Set(this.allowMultiple() ? this.openIds() : []);
    const open = !this.openIds().has(id);
    if (open) {
      next.add(id);
    } else {
      next.delete(id);
    }
    this.openIds.set(next);
    this.toggled.emit({ id, open });
  }

  protected onHeaderKeydown(event: KeyboardEvent, index: number): void {
    const headers = (event.currentTarget as HTMLElement)
      .closest('.accordion')
      ?.querySelectorAll<HTMLButtonElement>('.accordion__header');
    if (!headers || headers.length === 0) {
      return;
    }
    let target: number | null = null;
    if (event.key === 'ArrowDown') {
      target = (index + 1) % headers.length;
    } else if (event.key === 'ArrowUp') {
      target = (index - 1 + headers.length) % headers.length;
    } else if (event.key === 'Home') {
      target = 0;
    } else if (event.key === 'End') {
      target = headers.length - 1;
    }
    if (target !== null) {
      event.preventDefault();
      headers[target].focus();
    }
  }
}
