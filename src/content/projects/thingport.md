---
title: Thingport
description: A library for collecting and previewing 3D-printable models.
category: selfhost
url: https://github.com/TautvydasDerzinskas/Thingport
---

Thingport brings models from sites like Printables, MakerWorld, and Thingiverse into a local library alongside uploaded files. It can keep the source link with the model and preview common 3D formats in the browser.

## Unique use cases

I’ll fill in how I organize print ideas, keep track of where models came from, and find files again when I’m ready to print.

## Docker Compose

```yaml
services:
  db:
    image: postgres:16-alpine
    restart: unless-stopped
    environment:
      POSTGRES_USER: ${POSTGRES_USER:-thingport}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?Set a URL-safe database password}
      POSTGRES_DB: ${POSTGRES_DB:-thingport}
    volumes:
      - thingport_db:/var/lib/postgresql/data
    networks:
      - app-net
    healthcheck:
      test:
        - CMD-SHELL
        - pg_isready -U ${POSTGRES_USER:-thingport}
      interval: 5s
      timeout: 5s
      retries: 10

  backend:
    image: ghcr.io/tautvydasderzinskas/thingport-backend:latest
    restart: unless-stopped
    environment:
      PUID: ${PUID:-1000}
      PGID: ${PGID:-1000}
      AUTH_SECRET: ${AUTH_SECRET:?Generate an auth secret}
      AUTH_TOKEN_TTL: ${AUTH_TOKEN_TTL:-43200}
      PUBLIC_URL: ${PUBLIC_URL:-}
      SMTP_HOST: ${SMTP_HOST:-}
      SMTP_PORT: ${SMTP_PORT:-587}
      SMTP_SECURE: ${SMTP_SECURE:-false}
      SMTP_USER: ${SMTP_USER:-}
      SMTP_PASS: ${SMTP_PASS:-}
      SMTP_FROM: ${SMTP_FROM:-Thingport <no-reply@localhost>}
      FILE_STORAGE: /app/storage
      DATABASE_URL: postgresql://${POSTGRES_USER:-thingport}:${POSTGRES_PASSWORD:?Set a URL-safe database password}@db:5432/${POSTGRES_DB:-thingport}?schema=public
      CORS_ORIGINS: ${CORS_ORIGINS:-}
      # Set this to the URL of a separate FlareSolverr instance if needed.
      FLARESOLVERR_URL: ${FLARESOLVERR_URL:-}
    depends_on:
      db:
        condition: service_healthy
    volumes:
      - thingport_storage:/app/storage
    networks:
      - app-net

  frontend:
    image: ghcr.io/tautvydasderzinskas/thingport-frontend:latest
    restart: unless-stopped
    ports:
      - ${WEB_PORT:-80}:80
    depends_on:
      - backend
    networks:
      - app-net

volumes:
  thingport_storage:
  thingport_db:

networks:
  app-net:
    driver: bridge
```
