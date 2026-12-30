import { createHmac, randomUUID } from 'node:crypto';

import request from 'supertest';
import { beforeAll, describe, expect, it } from 'vitest';

import { createApp } from '../src/app';

/**
 * Tests HTTP de la feature : auth, pagination, erreurs.
 * Outils (vitest, supertest) en versions <version> du projet créé.
 * Non exécutés dans le cadre de cet exemple.
 */
const app = createApp();
let authHeader: string;

function signToken(payload: Record<string, unknown>): string {
  const payloadPart = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = createHmac('sha256', process.env.AUTH_TOKEN_SECRET ?? '')
    .update(payloadPart)
    .digest('base64url');
  return `${payloadPart}.${signature}`;
}

beforeAll(() => {
  // Secret éphémère généré pour le test, jamais une vraie valeur.
  process.env.AUTH_TOKEN_SECRET = randomUUID();
  const token = signToken({
    sub: 'user-1',
    email: 'personne@exemple.fr',
    roles: ['ROLE_USER'],
    exp: Math.floor(Date.now() / 1000) + 3600,
  });
  authHeader = `Bearer ${token}`;
});

describe('authentification', () => {
  it('refuse sans jeton, format d’erreur uniforme', async () => {
    const res = await request(app).get('/items');
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('unauthorized');
  });

  it('refuse un jeton falsifié', async () => {
    const res = await request(app)
      .get('/items')
      .set('Authorization', 'Bearer abc.def');
    expect(res.status).toBe(401);
  });
});

describe('pagination et création', () => {
  it('crée puis liste avec total et bornes', async () => {
    const created = await request(app)
      .post('/items')
      .set('Authorization', authHeader)
      .send({ name: 'Premier item' });
    expect(created.status).toBe(201);
    expect(created.body.status).toBe('draft');

    const list = await request(app)
      .get('/items?page=1&perPage=500')
      .set('Authorization', authHeader);
    expect(list.status).toBe(200);
    expect(list.body.perPage).toBe(100); // borné
    expect(list.body.total).toBeGreaterThanOrEqual(1);
  });

  it('valide les données avec détails par champ', async () => {
    const res = await request(app)
      .post('/items')
      .set('Authorization', authHeader)
      .send({ name: '  ' });
    expect(res.status).toBe(422);
    expect(res.body.error.code).toBe('validation_error');
    expect(res.body.error.details.name).toBeDefined();
  });

  it('répond 404 au même format pour un item inconnu', async () => {
    const res = await request(app)
      .get('/items/inconnu')
      .set('Authorization', authHeader);
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('not_found');
  });
});
