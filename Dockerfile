# --- Stage 1: Frontend ---
FROM node:24-bookworm-slim AS frontend-build
WORKDIR /app/client

COPY client/package*.json ./
RUN npm ci --no-audit --no-fund

COPY client/ ./
RUN npm run build


# --- Stage 2: Backend ---
FROM node:24-bookworm-slim AS backend-build
WORKDIR /app

COPY server/package*.json ./
RUN npm ci --no-audit --no-fund

COPY server/ ./
RUN npm run build


# --- Stage 3: Production ---
FROM node:24-bookworm-slim AS runner
WORKDIR /app

ENV NODE_ENV=production

COPY server/package*.json ./
RUN npm ci --omit=dev --no-audit --no-fund \
    && npm cache clean --force

COPY --from=backend-build /app/dist ./dist
COPY --from=frontend-build /app/client/dist ./public

EXPOSE 3000

USER node

CMD ["node", "dist/index.js"]