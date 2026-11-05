# AstroPaper migration

The existing Astro 5 app now uses the global and typography styles from [AstroPaper v5.5.0](https://github.com/satnaing/astro-paper/tree/v5.5.0), with a custom homepage, header, and project layouts. Upstream MIT attribution is in `licenses/AstroPaper-LICENSE`. This is a selective migration; AstroPaper search and tag archives are not included.

## Design

- The homepage contains a short introduction and a link to About. Projects and articles have their own listing pages.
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

Write the page body below the frontmatter. Available categories are `3d-print`, `selfhost`, and `game-photography`. The `featured` field is retained in the schema but does not currently affect the homepage or project listings. Category labels live in `src/data/project-categories.ts`; adding categories also requires extending the schema enum in `src/content.config.ts`. The example appears at `/projects/entry/my-project/`.

For writing, use the existing blog frontmatter documented in README and optionally add `draft: true`. Drafts are excluded from routes, lists, and RSS; featured posts are included in RSS. Use an ISO date such as `'2026-11-04'`. The filename determines the URL; keep the existing `slug` field equal to that filename.

## Validation and hosting

Use Node 22.13+ and npm. Run `npm ci`, `npm run dev`, `npm run lint`, `npm run check-types`, and `npm run build`. Build output is the root `dist/` directory. The S3 workflow installs the committed `package-lock.json` with `npm ci`, builds Astro instead of Jekyll, and uploads `dist/` to the existing staging/production destinations. No deployment was performed as part of this migration.

AWS infrastructure and the CloudFormation stack are maintained and deployed from a separate repository. This repository contains the website content deployment workflow; caching and response headers are configured with the infrastructure.

The npm lockfile is tracked; the redundant pnpm lockfile and pnpm-specific configuration have been removed. Prettier uses `.prettierrc.json`. The unused React/shadcn template components, supporting utilities, unreferenced sample images, and React integration have been removed. Pages use Astro components and Markdown/MDX content. `/resume.html` forwards existing links to `/resume/`.
