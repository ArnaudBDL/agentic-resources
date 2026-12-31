import { Component } from '@angular/core';

type Theme = 'dark' | 'light' | 'system';

// Selecteur de theme dark/light/systeme (header) : defaut systeme,
// choix memorise, data-bs-theme sur <html>. Aucune couleur en dur
// dans les composants : jetons --app-* de src/styles.scss.
@Component({
  selector: 'app-theme-selector',
  standalone: true,
  template: `
    <label>Theme
      <select (change)="apply($any($event.target).value)">
        <option value="system">Systeme</option>
        <option value="light">Clair</option>
        <option value="dark">Sombre</option>
      </select>
    </label>`,
})
export class ThemeSelectorComponent {
  apply(theme: Theme): void {
    const dark = theme === 'dark' ||
      (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset['bsTheme'] = dark ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
  }
}
