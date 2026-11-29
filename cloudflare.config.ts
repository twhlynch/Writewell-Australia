// @ts-check
import { defineConfig } from "cf/config";
import { site } from "./src/data/site.ts";

// Deployed as an assets only Worker
export default defineConfig(({ mode }) => {
	return {
		worker: {
			name: mode ? `${site.worker}-${mode}` : site.worker,
			compatibilityDate: "2026-11-01",
			observability: {
				enabled: true,
			},
			workersDev: true,
			assets: {
				notFoundHandling: "404-page",
			},
		},
	};
});
