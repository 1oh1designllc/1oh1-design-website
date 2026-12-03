/**
 * Every public page on the site, in one place.
 *
 * This is the source of truth for sitemap.xml and llms.txt. It replaced a
 * generator that scraped <Helmet> tags out of the page files with regular
 * expressions, which got both files wrong: Privacy and Terms set their title
 * through a {title} prop on a shared layout, so the scraper could not see
 * them, and it happily listed the path="*" catch-all as a real page. The
 * sitemap that shipped from it was missing /fix-my-file entirely — the one
 * page the whole funnel points at.
 *
 * Adding a page? Add it here too, or it will not be in either file. The 404
 * route is deliberately absent: it is noindex and must never be advertised.
 *
 * priority and changefreq are hints to crawlers, not commands. They are set
 * honestly — this is a brochure site that changes a few times a year, not a
 * news site, and the previous values claimed daily updates at top priority
 * for every page, which tells a crawler nothing.
 */
export const SITE_ORIGIN = 'https://1oh1designllc.com';

export const PAGES = [
	{
		path: '/',
		title: '1OH1 Design LLC - Print-Ready Graphic Design',
		description:
			'Print and graphic design by Jude at 1OH1 Design LLC. A free browser-based print check, a flat $49 file fix, and custom design work.',
		priority: '1.0',
		changefreq: 'monthly'
	},
	{
		path: '/fix-my-file',
		title: 'Fix My File - 1OH1 Design LLC',
		description:
			'Send print artwork that did not pass and get it back press-ready for a flat $49, with a plain-English note on what was wrong.',
		priority: '0.9',
		changefreq: 'monthly'
	},
	{
		path: '/portfolio',
		title: 'Work - 1OH1 Design LLC',
		description:
			'Design and print work from 1OH1 Design LLC, including the ONE ZERO ONE merch label and the Will It Print? file checker.',
		priority: '0.7',
		changefreq: 'monthly'
	},
	{
		path: '/about',
		title: 'About - 1OH1 Design LLC',
		description:
			'Jude runs 1OH1 Design LLC, a one-person print and graphic design studio, and built the Will It Print? file checker.',
		priority: '0.6',
		changefreq: 'yearly'
	},
	{
		path: '/privacy',
		title: 'Privacy Policy - 1OH1 Design LLC',
		description: 'What 1OH1 Design LLC collects, why, and how long it is kept.',
		priority: '0.3',
		changefreq: 'yearly'
	},
	{
		path: '/terms',
		title: 'Terms of Use - 1OH1 Design LLC',
		description:
			'The terms you agree to when you send a file to 1OH1 Design LLC or buy design work.',
		priority: '0.3',
		changefreq: 'yearly'
	}
];
