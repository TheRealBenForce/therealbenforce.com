import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    id: z.number(),
    slug: z.string(),
    title: z.string(),
    description: z.string(),
    imageUrl: z.string().optional(),
    imageAlt: z.string().optional(),
    pubDate: z.string(),
    author: z.string().default('Ben Force'),
    avatarUrl: z.string().optional(),
    category: z.string().default('General'),
    readTime: z.number().optional(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false)
  })
})

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.string().optional(),
    updatedDate: z.string().optional()
  })
})

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['3d-print', 'selfhost', 'game-photography']),
    url: z.string().url().optional(),
    featured: z.boolean().default(false)
  })
})

export const collections = { blog, pages, projects }
