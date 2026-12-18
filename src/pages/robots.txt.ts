import type { APIRoute } from "astro";
import { site } from "../data/site";

const robots = `
User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap-index.xml
`;

export const GET: APIRoute = () => {
	return new Response(robots.trim(), {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
};
