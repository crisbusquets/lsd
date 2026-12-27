# lluissallesdiego.com

Website of Lluís Sallés, built with [Astro](https://astro.build) and hosted on Netlify.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Update content

| What | Where |
| :-- | :-- |
| Publications | One Markdown file each in `src/content/publicaciones/`. The highest number shows first. Covers go in `src/assets/resources/publications/`. |
| Talks | `src/data/conferencias.ts`, newest first |
| Design portfolio | `src/components/DisenoDesktop.astro` **and** `src/components/DisenoMobile.astro`: edit both |
| Teaching, workshops, bio | The matching file in `src/pages/` |
| Menu | `src/components/Navigation.astro` |

Netlify handles the contact form (`src/components/ContactForm.astro`) and then shows `src/pages/gracias.astro`.
