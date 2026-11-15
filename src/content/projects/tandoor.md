---
title: Tandoor Recipes
description: A recipe collection, meal planner, and shopping list.
category: selfhost
url: https://github.com/TandoorRecipes/recipes
---

Tandoor Recipes keeps recipes in a searchable collection. You can import recipes from supported websites, schedule them in a meal plan, and turn the plan’s ingredients into a shopping list.

## Unique use cases

I’ll fill in how I decide which recipes to save and where Tandoor fits into planning meals and shopping.

## Docker Compose

```yaml
# In .env, set SECRET_KEY, ALLOWED_HOSTS, POSTGRES_DB, POSTGRES_USER, and POSTGRES_PASSWORD.
# Also set DB_ENGINE=django.db.backends.postgresql and POSTGRES_HOST=db_recipes.
services:
  db_recipes:
    labels:
      com.centurylinklabs.watchtower.enable: "true"
    image: postgres:16-alpine
    container_name: tandoor_db
    restart: always
    volumes:
      - tandoor-postgresql:/var/lib/postgresql/data
    env_file:
      - ./.env
    networks:
      - tandoor

  web_recipes:
    labels:
      com.centurylinklabs.watchtower.enable: "true"
    image: vabene1111/recipes
    container_name: tandoor_app
    restart: always
    ports:
      - '2000:80'
    env_file:
      - ./.env
    volumes:
      - tandoor-staticfiles:/opt/recipes/staticfiles
      - tandoor-mediafiles:/opt/recipes/mediafiles
    depends_on:
      - db_recipes
    networks:
      - tandoor

volumes:
  tandoor-staticfiles:
  tandoor-mediafiles:
  tandoor-postgresql:

networks:
  tandoor:
    driver: bridge
```
