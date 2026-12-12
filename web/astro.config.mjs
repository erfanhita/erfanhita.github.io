import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://erfanhita.com",
  output: "static",
  trailingSlash: "always",
  build: {
    format: "directory",
    inlineStylesheets: "always",
  },
  compressHTML: true,
});
