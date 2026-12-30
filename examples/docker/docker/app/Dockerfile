# Image applicative multi-étapes, exemple générique Node.js.
# Adapter la base et les commandes à la stack retenue à l'interview ;
# versions <version> épinglées, jamais "latest" en production.
# Contexte de build : apps/app du projet créé (voir compose.yaml).

# --- Étape build : dépendances et compilation, jetées ensuite ---
FROM node:<version>-alpine AS build
WORKDIR /app

# Dépendances d'abord : couche mise en cache tant qu'elles ne changent pas.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build && npm prune --omit=dev

# --- Étape runtime : le minimum pour exécuter ---
FROM node:<version>-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app

# Utilisateur non-root fourni par l'image de base.
USER node

COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --from=build --chown=node:node /app/package.json ./package.json

EXPOSE 3000

# Même sonde que le healthcheck compose (route /health sans donnée).
HEALTHCHECK --interval=30s --timeout=5s --retries=3 --start-period=20s \
    CMD wget --quiet --tries=1 --spider http://localhost:3000/health || exit 1

CMD ["node", "dist/main.js"]
