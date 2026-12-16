import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  site: "https://omartawad.github.io/",
  base: "/",
  output: "static",
  integrations: [react(), mdx()],
  vite: { plugins: [tailwind()] },
});
