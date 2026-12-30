// Test unitaire du contrôleur de santé (<outil-test> à l'interview).
import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('répond ok', () => {
    expect(new HealthController().check()).toEqual({ status: 'ok' });
  });
});
