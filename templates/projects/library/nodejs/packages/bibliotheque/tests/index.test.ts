// Test du contrat public (<outil-test> à l'interview).
import { version } from '../src/index';

describe('version', () => {
  it('est définie', () => {
    expect(version()).toBeTruthy();
  });
});
