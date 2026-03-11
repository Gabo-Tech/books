import { books } from '$lib/data/books';
import type { RequestHandler } from './$types';

const siteUrl = 'https://understanding-software-engineering.vercel.app';

export const prerender = true;

export const GET: RequestHandler = async () => {
	const now = new Date().toISOString();
	const urls = ['/', ...books.map((book) => book.localPath)].map(
		(path) => `<url><loc>${siteUrl}${path}</loc><lastmod>${now}</lastmod><changefreq>weekly</changefreq><priority>${path === '/' ? '1.0' : '0.8'}</priority></url>`
	);

	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8'
		}
	});
};
