import type { APIRoute } from "astro";
import { site } from "../data/site";

const manifest = {
	name: site.name,
	short_name: site.shortName,
	description: site.tagline,
	start_url: "/",
	display: "browser",
	background_color: site.themeColor,
	theme_color: site.themeColor,
	icons: [
		{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
		{ src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
	],
};

export const GET: APIRoute = () => {
	return new Response(JSON.stringify(manifest, null, "\t"), {
		headers: { "Content-Type": "application/manifest+json" },
	});
};
