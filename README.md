# therealbenforce.com

Personal site of **Ben Force** — enterprise security professional, SOAR developer, and cloud infrastructure engineer.

Built with Astro and Tailwind CSS, adapting AstroPaper's minimal styling. See [MIGRATION.md](MIGRATION.md) for the design, content workflow, and migration details.

## Development

Use Node 22.13+ and npm. The committed `package-lock.json` records the dependency versions used locally and in CI.

```bash
npm ci
npm run dev
```

Both servers accept connections from your local network by default. `npm run dev` uses port 4321 and updates as you edit. For the production build, run `npm run build` followed by `npm run preview` (port 4323). Preview serves the latest `dist/` output, so rebuild after making changes. From another device, use this computer's LAN IP instead of localhost.

Run `npm run lint` and `npm run check-types` before merging. Prettier settings live in `.prettierrc.json`; `npm run format` formats the source files. Use `npm install` when intentionally changing dependencies and commit the updated lockfile.

## Deployment

The GitHub Actions workflow in `.github/workflows/build-and-deploy.yaml` installs dependencies with `npm ci`, builds Astro, and uploads the root `dist/` directory to S3. Matching pushes to `main` deploy to production; other branches deploy to staging. Manual runs select the target bucket.

AWS infrastructure and its CloudFormation stack are maintained and deployed from a separate repository. This repository deploys website content to the existing infrastructure. Response headers and caching belong in the infrastructure configuration.

## Adding Content

### Blog Posts

Create a new `.mdx` file in `src/content/blog/` with this frontmatter:

```yaml
---
id: 2
slug: 'my-post-slug'
title: 'Post Title'
description: 'A short description'
pubDate: '2026-11-04'
author: 'Ben Force'
category: 'Security'
readTime: 5
featured: false
---
```

### Pages

Create a new `.md` file in `src/content/pages/` with:

```yaml
---
title: 'Page Title'
description: 'A short description'
---
```

Access at `/pages/your-file-name`.

### Resume Data

Edit the TypeScript files in `src/data/` for personal and resume information:

- `experience.ts` — work history
- `education.ts` — degrees
- `certifications.ts` — professional certs
- `site-config.ts` — name, bio, social links

Projects live in `src/content/projects/*.md`; see `MIGRATION.md` for their frontmatter and category conventions. The older `src/data/projects.ts` is no longer used by the project pages.
