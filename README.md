# therealbenforce.com

Personal site of **Ben Force** — enterprise security professional, SOAR developer, and cloud infrastructure engineer.

Built with Astro and Tailwind CSS, adapting AstroPaper's minimal styling. See [MIGRATION.md](MIGRATION.md) for the design, content workflow, and migration details.

## Development

```bash
npm install
npm run dev
```

Both servers accept connections from your local network by default. `npm run dev` uses port 4321 and updates as you edit. For the production build, run `npm run build` followed by `npm run preview` (port 4323). Preview serves the latest `dist/` output, so rebuild after making changes. From another device, use this computer's LAN IP instead of localhost.

## Adding Content

### Blog Posts

Create a new `.mdx` file in `src/content/blog/` with this frontmatter:

```yaml
---
id: 2
slug: 'my-post-slug'
title: 'Post Title'
description: 'A short description'
pubDate: 'Month Day, Year'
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

Edit the TypeScript files in `src/data/`:

- `experience.ts` — work history
- `education.ts` — degrees
- `certifications.ts` — professional certs
- `src/content/projects/*.md` — projects (replaces the earlier `projects.ts` data)
- `site-config.ts` — name, bio, social links
