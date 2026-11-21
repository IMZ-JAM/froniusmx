// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  i18n: {
    defaultLocale: "es-MX",
    locales: ["es", "es-MX", "en"],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
