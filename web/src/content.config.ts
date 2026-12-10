import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// El id de cada entrada sale del nombre del archivo, que el sync escribe igual
// al slug: así getEntry('novels', slug) sigue resolviendo.
const json = (dir: string) => glob({ pattern: '*.json', base: `./src/content/${dir}` });

const sagas = defineCollection({
  loader: json('sagas'),
  schema: z.object({
    slug: z.string(),
    name: z.string(),
    description: z.string(),
    order: z.number(),
  }),
});

const phases = defineCollection({
  loader: json('phases'),
  schema: z.object({
    slug: z.string(),
    name: z.string(),
    description: z.string(),
    order: z.number(),
    // Cara del calendario. Se sincroniza desde la propiedad "Reverso" de la base
    // Fases de Notion. Default por si el JSON viene de un sync anterior.
    reverse: z.boolean().default(false),
  }),
});

const novels = defineCollection({
  loader: json('novels'),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    synopsis: z.string(),
    status: z.string().nullable(),
    format: z.string().nullable().default(null),
    categories: z.array(z.string()),
    tags: z.array(z.string()),
    featured: z.boolean(),
    // Historias que no salen en ningún listado. Se sincroniza desde la propiedad
    // "Oculta" de Notion. Default por si el JSON viene de un sync anterior.
    hidden: z.boolean().default(false),
    saga: z.string().nullable().default(null),
    sagaOrder: z.number().nullable().default(null),
    phase: z.string().nullable().default(null),
    phaseOrder: z.number().nullable().default(null),
    releaseWindow: z.string().nullable().default(null),
    related: z.array(z.string()).default([]),
  }),
});

const chapters = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/chapters' }),
  schema: z.object({
    novelSlug: z.string(),
    number: z.number(),
    title: z.string(),
    chapterSlug: z.string(),
    publishedAt: z.string(),
  }),
});

const lockedChapters = defineCollection({
  loader: json('lockedChapters'),
  schema: z.object({
    novelSlug: z.string(),
    number: z.number(),
    title: z.string(),
    chapterSlug: z.string(),
    unlocksAt: z.string(),
  }),
});

export const collections = { sagas, phases, novels, chapters, lockedChapters };
