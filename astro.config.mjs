// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://lluissallesdiego.com",
  // Keep quotes and dashes exactly as written
  markdown: { smartypants: false },
});
