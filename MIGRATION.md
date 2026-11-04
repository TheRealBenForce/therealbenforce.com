# AstroPaper migration

The existing Astro 5 app now uses the global and typography styles from [AstroPaper v5.5.0](https://github.com/satnaing/astro-paper/tree/v5.5.0), with a custom homepage, header, and project layouts. Upstream MIT attribution is in `licenses/AstroPaper-LICENSE`. This is a selective migration; AstroPaper search and tag archives are not included.

## Design

- A quiet introduction and selected projects lead the homepage; at most two articles follow.
- Projects has a native disclosure dropdown with keyboard/touch access, Escape, and outside-click dismissal.
- ClientRouter preserves SPA navigation while each route builds to HTML.
- About is a short biography; Resume contains the existing work history, education, and certifications.
- Theme preference persists across visits and client-side navigation.

## Content

Personal information is in `src/data/site-config.ts`. Resume files are `experience.ts`, `education.ts`, and `certifications.ts`. These were checked against the existing .com site. The two seeded projects use descriptions already in this repository. Empty categories have no invented entries or photographs. The SOAR article and Uses page were preserved from the earlier migration; review those before publishing.

Add a Markdown file to `src/content/projects/`:

```yaml
---
title: My project
description: A short description.
category: selfhost
url: https://github.com/TheRealBenForce/my-project
featured: true
---
```

Write the page body below the frontmatter. Available categories are `3d-print`, `selfhost`, and `game-photography`. Featured projects appear on the homepage. Category labels live in `src/data/project-categories.ts`; adding categories also requires extending the schema enum in `src/content.config.ts`. The example appears at `/projects/entry/my-project/`.

For writing, use the existing blog frontmatter documented in README and optionally add `draft: true`. Drafts are excluded from routes, lists, and RSS; featured posts are included in RSS. Use an ISO date such as `'2026-11-04'`. The filename determines the URL; keep the existing `slug` field equal to that filename.

## Validation and hosting

Use Node 22.12+ and run `npm install`, `npm run dev`, `npm run build`, and `npm run check-types`. Build output is `dist/`. The existing S3 workflow now builds Astro instead of Jekyll, retaining its staging/production destinations. No deployment was performed as part of this migration.

This repository ignores lockfiles, so the workflow uses `npm install`. Tracking a lockfile and adopting `npm ci` is a useful follow-up. Legacy React/shadcn components remain available for incremental cleanup; the new public pages use Astro components. `/resume.html` forwards existing links to `/resume/`.
