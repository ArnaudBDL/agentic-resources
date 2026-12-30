// Test du gestionnaire de messages (<outil-test> à l'interview).
import { handle } from './main';

describe('handle', () => {
  it('répond pong à ping', () => {
    expect(handle({ type: 'ping' })).toBe('pong');
  });
});
