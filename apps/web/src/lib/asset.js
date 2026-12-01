/**
 * Build a URL for a file in public/.
 *
 * Vite rewrites asset URLs it can see in CSS and imports, but not paths kept
 * as strings in data (the case-study images, for instance). Those have to
 * respect the build's base themselves, or they break anywhere the site is not
 * served from the domain root — a preview build, a subfolder deploy.
 *
 * asset('/work/ozo/wordmark.webp') -> '/work/ozo/wordmark.webp' in production,
 * './work/ozo/wordmark.webp' in a relative-base build.
 */
export const asset = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\//, '')}`;

export default asset;
