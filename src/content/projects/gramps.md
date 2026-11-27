---
title: Gramps Web
description: A browser-based workspace for family history research.
category: selfhost
url: https://github.com/gramps-project/gramps-web
---

Gramps Web brings the Gramps genealogy tools into a browser. A family tree can connect people and events with source citations, places, and media such as scanned records and photographs.

## Use Cases - AI Family Tree Research

I use Gramps Web to build my own family tree. I do a lot of research on Ancestry and Family Tree Finder, but I find those sites cluttered when I want to show my family what I’ve found. Gramps gives me a place to put the tree together in a way I’m happy to share with them.

I’ve spent years working toward Italian citizenship. Along the way, I’ve collected records that go back several generations across multiple branches of my family in Italy. I gave Hermes Agent images and PDFs of records for my deceased relatives and had it build out the tree in Gramps in a series of passes.

1. Start with birth certificates and baptismal records to establish the people in the tree and their parentage.
2. Add death details from death certificates.
3. Use marriage certificates to establish unions.
4. Revisit the records to update the places associated with those events.
5. Make a final pass for other people named in the records and link them where the documents support a relationship.

I had a lot of fun watching the tree take shape from documents I’d spent years collecting. I was surprised how well it worked and how little putzing around I had to do in Gramps itself.

<figure>
  <a href="/images/projects/gramps-ancestor-chart.png" aria-label="View the ancestor chart at full size">
    <img src="/images/projects/gramps-ancestor-chart.png" width="1930" height="1380" loading="lazy" decoding="async" alt="Gramps Web ancestor chart showing several generations, with two entries redacted." />
  </a>
  <figcaption>My Gramps Web ancestor chart. Select the image to view it at full size.</figcaption>
</figure>

## Docker Compose

```yaml
services:
  grampsweb: &grampsweb
    image: ghcr.io/gramps-project/grampsweb:latest
    restart: unless-stopped
    ports:
      - '5100:5000'
    environment:
      GRAMPSWEB_TREE: ${GRAMPSWEB_TREE:-Family Tree}
      GRAMPSWEB_CELERY_CONFIG__broker_url: redis://grampsweb_redis:6379/0
      GRAMPSWEB_CELERY_CONFIG__result_backend: redis://grampsweb_redis:6379/0
      GRAMPSWEB_RATELIMIT_STORAGE_URI: redis://grampsweb_redis:6379/1
    depends_on:
      - grampsweb_redis
    volumes:
      - gramps_users:/app/users
      - gramps_index:/app/indexdir
      - gramps_thumb_cache:/app/thumbnail_cache
      - gramps_cache:/app/cache
      - gramps_secret:/app/secret
      - gramps_db:/root/.gramps/grampsdb
      - gramps_media:/app/media
      - gramps_tmp:/tmp

  grampsweb_celery:
    <<: *grampsweb
    container_name: grampsweb_celery
    ports: []
    depends_on:
      - grampsweb
      - grampsweb_redis
    command: celery -A gramps_webapi.celery worker --loglevel=INFO --concurrency=2

  grampsweb_redis:
    image: docker.io/valkey/valkey:8-alpine
    container_name: grampsweb_redis
    restart: always

volumes:
  gramps_users:
  gramps_index:
  gramps_thumb_cache:
  gramps_cache:
  gramps_secret:
  gramps_db:
  gramps_media:
  gramps_tmp:
```
