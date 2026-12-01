import { defineConfig } from "astro/config";
import { siteConfig } from "./site.config";

export default defineConfig({
  site: siteConfig.url,
  trailingSlash: "always",
  build: {
    format: "directory"
  }
});
