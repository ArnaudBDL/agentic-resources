import { createHmac, timingSafeEqual } from 'node:crypto';

import type { NextFunction, Request, Response } from 'express';

import type { AuthenticatedUser } from '../types/http';
import { ApiError } from '../utils/api-error';

/**
 * Vérifie un jeton Bearer au format compact `payload.signature`
 * (payload JSON base64url, signature HMAC-SHA256).
 * Le secret vient de l'environnement, jamais du code.
 * Un projet réel peut substituer une bibliothèque JWT vérifiée :
 * le contrat (req.user ou 401) ne change pas.
 */
export function requireAuth(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  try {
    const header = req.header('authorization') ?? '';
    const [scheme, token] = header.split(' ');
    if (scheme !== 'Bearer' || !token) {
      throw ApiError.unauthorized();
    }
    req.user = verifyToken(token);
    next();
  } catch (error) {
    next(error instanceof ApiError ? error : ApiError.unauthorized());
  }
}

function verifyToken(token: string): AuthenticatedUser {
  const secret = process.env.AUTH_TOKEN_SECRET;
  if (!secret) {
    // Erreur de configuration : ne rien révéler au client.
    throw new Error('AUTH_TOKEN_SECRET manquant');
  }

  const [payloadPart, signaturePart] = token.split('.');
  if (!payloadPart || !signaturePart) {
    throw ApiError.unauthorized();
  }

  const expected = createHmac('sha256', secret)
    .update(payloadPart)
    .digest();
  const received = Buffer.from(signaturePart, 'base64url');
  if (
    received.length !== expected.length ||
    !timingSafeEqual(received, expected)
  ) {
    throw ApiError.unauthorized();
  }

  const payload = JSON.parse(
    Buffer.from(payloadPart, 'base64url').toString('utf8'),
  ) as { sub?: unknown; email?: unknown; roles?: unknown; exp?: unknown };

  if (
    typeof payload.sub !== 'string' ||
    typeof payload.email !== 'string' ||
    typeof payload.exp !== 'number' ||
    payload.exp * 1000 < Date.now()
  ) {
    throw ApiError.unauthorized('Session expirée, reconnectez-vous.');
  }

  return {
    id: payload.sub,
    email: payload.email,
    roles: Array.isArray(payload.roles)
      ? payload.roles.filter((r): r is string => typeof r === 'string')
      : [],
  };
}
