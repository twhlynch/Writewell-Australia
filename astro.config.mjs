// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { site } from "./src/data/site";

// https://astro.build/config
export default defineConfig({
	site: `https://${site.domain}`,
	integrations: [sitemap()],
});
