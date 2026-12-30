import { createServer, type Server } from 'node:http';
import { randomBytes, timingSafeEqual } from 'node:crypto';

// Serveur local optionnel : 127.0.0.1 uniquement, port éphémère,
// jeton aléatoire par session exigé sur chaque requête.
export function startLocalServer(): Promise<{ server: Server; port: number; token: string }> {
  const token = randomBytes(32).toString('hex');
  const server = createServer((req, res) => {
    const provided = req.headers['x-local-token'] ?? '';
    const ok =
      typeof provided === 'string' &&
      provided.length === token.length &&
      timingSafeEqual(Buffer.from(provided), Buffer.from(token));
    if (!ok) {
      res.writeHead(401).end();
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      const port = typeof address === 'object' && address ? address.port : 0;
      resolve({ server, port, token });
    });
  });
}
