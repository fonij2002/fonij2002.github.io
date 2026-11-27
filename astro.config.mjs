import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";

export default defineConfig({
  site: "https://fonij2002.com",
  base: "/",
  trailingSlash: "always",

  integrations: [sitemap(), icon()],

  vite: {
    plugins: [tailwindcss()],
  },
});
