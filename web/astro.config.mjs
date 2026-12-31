import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://erfanhita.com",
  output: "static",
  trailingSlash: "always",
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  build: {
    format: "directory",
    inlineStylesheets: "auto",
  },
  compressHTML: true,
});
