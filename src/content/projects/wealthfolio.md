---
title: Wealthfolio
description: A local-first tracker for investments and personal finances.
category: selfhost
url: https://github.com/wealthfolio/wealthfolio
---

Wealthfolio brings holdings and transactions from multiple accounts into one dashboard. It can show portfolio performance and allocation, and the self-hosted edition keeps its database on your server.

## Unique use cases

I’ll fill in what I bring into Wealthfolio and which views I come back to when reviewing my accounts.

## Docker Compose

```yaml
services:
  wealthfolio:
    image: wealthfolio/wealthfolio:latest
    container_name: wealthfolio
    restart: unless-stopped
    ports:
      - ${WF_PORT:-8088}:8088
    volumes:
      - ${WEALTHFOLIO_DATA_PATH:-./data}:/data
    environment:
      WF_LISTEN_ADDR: 0.0.0.0:8088
      WF_DB_PATH: /data/wealthfolio.db
      WF_SECRET_KEY: ${WF_SECRET_KEY:?Generate a secret key}
      # Single-quote the Argon2id hash in .env to preserve its dollar signs.
      WF_AUTH_PASSWORD_HASH: ${WF_AUTH_PASSWORD_HASH:?Generate an Argon2id password hash}
      WF_AUTH_TOKEN_TTL_MINUTES: ${WF_AUTH_TOKEN_TTL_MINUTES:-60}
      WF_CORS_ALLOW_ORIGINS: ${WF_CORS_ALLOW_ORIGINS:?Set the Wealthfolio origin}
      WF_MCP_ENABLED: "true"
    healthcheck:
      test:
        - CMD
        - wget
        - '--quiet'
        - '--tries=1'
        - '--spider'
        - http://127.0.0.1:8088/api/v1/healthz
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 15s
    deploy:
      resources:
        limits:
          memory: 512M
        reservations:
          memory: 128M
    security_opt:
      - no-new-privileges:true
    read_only: true
    tmpfs:
      - /tmp:size=64M
```
