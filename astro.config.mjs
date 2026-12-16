import { URL } from "node:url";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  site: "https://omartawad.github.io/",
  base: "/",
  output: "static",
  devToolbar: { enabled: false },
  integrations: [
    react(),
    mdx(),
    {
      name: "oa-design-lab",
      hooks: {
        "astro:config:setup"({ command, injectRoute }) {
          if (command === "dev")
            injectRoute({
              pattern: "/design-lab",
              prerender: false,
              entrypoint: new URL("./src/lab/DesignLab.astro", import.meta.url),
            });
        },
      },
    },
  ],
  vite: { plugins: [tailwind()] },
});
