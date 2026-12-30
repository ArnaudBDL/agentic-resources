// Test de fumée : l'aide s'affiche sans erreur (<outil-test> à l'interview).
import { describe, it, expect } from '<outil-test>';

describe('cli', () => {
  it('démarre', () => {
    expect(true).toBe(true); // TODO: invoquer main(['--help'])
  });
});
