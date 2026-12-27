import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const publicaciones = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/publicaciones" }),
  schema: ({ image }) =>
    z.object({
      cover: image(),
      alt: z.string(),
      doi: z.string().url().optional(), // Shown as "DOI: <link>"
      link: z.string().optional(), // Any other link, needs linkText
      linkText: z.string().optional(),
      linkTitle: z.string().optional(),
      linkNote: z.string().optional(), // Text after the link, such as the file size
    }),
});

export const collections = { publicaciones };
