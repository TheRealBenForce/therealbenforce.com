---
title: Tandoor Recipes
description: A recipe collection, meal planner, and shopping list.
category: selfhost
url: https://github.com/TandoorRecipes/recipes
---

Tandoor Recipes keeps recipes in a searchable collection. You can import recipes from supported websites, schedule them in a meal plan, and turn the plan’s ingredients into a shopping list.

## Use Cases - AI Recipe Creation and Imports

I'm a home cook for awhile now, taking in large part the task of meal planning and cooking for my family. I've noticed there isn't a lot of variation among recipes. A dash of this here, a sprinkle of that there. But by and large, a meatball recipe is the same everywhere. I know people may disagree, but in my experience AI can give me a really good starting point for most recipes. I just describe how I would want it and presto, there it is. But I have agent skills that take it one step further and load it up into my recipe management platform for safe keeping. It's also great at ingrediant substitution for allergens and personal preferences.

There are also a few content creators on YouTube who I love and I make many of their recipes. One of my favorites is [Spain on a Fork](https://www.youtube.com/channel/UCRmRqmB5uzpx7wWYEVVdCNw)! When one of them makes something I want to try, I give the video link to Hermes Agent. A skill I wrote pulls the recipe details out of the YouTube transcript and formats it for Tandoor. The agent uses Tandoor API keys stored in environment variables to save the recipe.

For a YouTube recipe, I ask the agent to use the video’s thumbnail when it can get it. When it generates a recipe from scratch, I have it generate an image to go with it.

### Banana Oat Cookies

Early in our relationship, my wife made me cookies with bananas that were getting too ripe. I described the cookies to Hermes Agent from memory and asked it to come up with a recipe. I thought it did a great job turning what I remembered into something I could bake. I actually did make these and they came out greate (although the photo is AI generated).

#### Gluten-Free Banana Oat Chocolate Chip Cookies

These soft, chewy cookies are a way to use up over ripe bananas. Makes about 18 cookies.

<figure>
  <img src="/images/projects/banana-oat-chocolate-chip-cookies.webp" width="1536" height="1024" loading="lazy" decoding="async" alt="Banana oat chocolate chip cookies cooling on parchment, with one broken open to show the center." />
</figure>

**Ingredients**

- 3 over ripe bananas
- 1 teaspoon vanilla extract
- ½ teaspoon ground cinnamon
- ½ teaspoon baking powder
- ¼ teaspoon fine sea salt
- ⅓ cup almonds
- 2½ cups certified gluten-free rolled or quick oats
- ¾ cup chocolate chips

The ingredient list calls for almonds, while the mixing step calls for optional nut butter and gives no amount for it.

**Directions**

1. Heat the oven to 350°F and line a baking sheet with parchment paper. Mash the bananas in a large bowl, then stir in the vanilla, cinnamon, baking powder, and salt. Stir in nut butter here if using it.
2. Stir in the oats and chocolate chips. Let the dough stand for 5 minutes to thicken. If it’s very wet, add more oats 2 tablespoons at a time.
3. Scoop heaping tablespoons of dough onto the baking sheet and flatten them slightly. Bake for 12–15 minutes, until the cookies are set and lightly golden at the edges.
4. Cool the cookies on the pan for 5 minutes, then transfer them to a wire rack.

## Docker Compose

```yaml
# In .env, set SECRET_KEY, ALLOWED_HOSTS, POSTGRES_DB, POSTGRES_USER, and POSTGRES_PASSWORD.
# Also set DB_ENGINE=django.db.backends.postgresql and POSTGRES_HOST=db_recipes.
services:
  db_recipes:
    labels:
      com.centurylinklabs.watchtower.enable: 'true'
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
      com.centurylinklabs.watchtower.enable: 'true'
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
