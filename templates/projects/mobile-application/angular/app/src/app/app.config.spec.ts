// Test de fumée de la configuration racine (<outil-test> à l'interview).
import { appConfig } from './app.config';

describe('appConfig', () => {
  it('déclare ses fournisseurs', () => {
    expect(appConfig.providers.length).toBeGreaterThan(0);
  });
});
