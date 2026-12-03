#!/usr/bin/env node
/**
 * Writes public/sitemap.xml and public/llms.txt from tools/pages.js.
 *
 * Runs before the build so both files land in dist. Keeping one list behind
 * both means a new page cannot end up in one file and not the other, which
 * is how the sitemap came to be missing /fix-my-file.
 *
 * lastmod is the date the page's source last changed in git, not the build
 * date: stamping every page with today each time you deploy tells a crawler
 * the whole site changed when it did not, and they learn to ignore it.
 * Falls back to the build date outside a git checkout.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { PAGES, SITE_ORIGIN } from './pages.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(here, '..');
const publicDir = path.join(webRoot, 'public');

const today = new Date().toISOString().slice(0, 10);

// Which source file backs each route, so lastmod can follow real edits.
const SOURCE_FOR = {
	'/': 'src/pages/HomePage.jsx',
	'/fix-my-file': 'src/pages/FixMyFilePage.jsx',
	'/portfolio': 'src/pages/PortfolioPage.jsx',
	'/about': 'src/pages/AboutPage.jsx',
	'/privacy': 'src/pages/PrivacyPage.jsx',
	'/terms': 'src/pages/TermsPage.jsx'
};

const lastModified = (routePath) => {
	const rel = SOURCE_FOR[routePath];
	if (!rel) return today;
	try {
		const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', rel], {
			cwd: webRoot,
			encoding: 'utf8',
			stdio: ['ignore', 'pipe', 'ignore']
		}).trim();
		return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : today;
	} catch {
		return today;
	}
};

const xmlEscape = (s) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const sitemap = () => {
	const urls = PAGES.map((page) => {
		const loc = xmlEscape(`${SITE_ORIGIN}${page.path === '/' ? '/' : page.path}`);
		return [
			'  <url>',
			`    <loc>${loc}</loc>`,
			`    <lastmod>${lastModified(page.path)}</lastmod>`,
			`    <changefreq>${page.changefreq}</changefreq>`,
			`    <priority>${page.priority}</priority>`,
			'  </url>'
		].join('\n');
	}).join('\n');

	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
};

const llms = () => {
	const entries = PAGES.map(
		(page) => `- [${page.title}](${page.path}): ${page.description}`
	).join('\n');
	return `## Pages\n${entries}\n`;
};

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap());
fs.writeFileSync(path.join(publicDir, 'llms.txt'), llms());

console.log(`Wrote sitemap.xml and llms.txt for ${PAGES.length} pages.`);
