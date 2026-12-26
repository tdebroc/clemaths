# Construit depuis la racine du dépôt : docker build -f api/Dockerfile .
# Étape 1 : compilation TypeScript
FROM node:22-slim AS build
WORKDIR /app
COPY api/package.json api/package-lock.json ./
RUN npm ci
COPY api/tsconfig.json ./
COPY api/src ./src
COPY api/test ./test
RUN npx tsc -p tsconfig.json

# Étape 2 : image d'exécution minimale, dépendances de production seulement, utilisateur non root
FROM node:22-slim
ENV NODE_ENV=production MIGRATIONS_DIR=/app/migrations
WORKDIR /app
COPY api/package.json api/package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/dist/src ./dist/src
COPY db/migrations ./migrations
USER node
EXPOSE 8080
CMD ["node", "dist/src/server.js"]
