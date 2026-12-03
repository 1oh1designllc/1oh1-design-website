# Deploying

**Push to `main`. That is the whole process.**

A GitHub Action builds the site and force-pushes the built files to the
`deploy` branch. Hostinger watches `deploy` and pulls it into `public_html`
automatically. End to end it takes under a minute.

Nothing is zipped, uploaded, or dragged into File Manager by hand. That
matters: the manual route is how an unstyled site once shipped, because the
CSS filename changed and the old one got published alongside a new
`index.html`.

## Where it goes

| Site | Domain | Deploys from |
| --- | --- | --- |
| Staging | `hushed-darkorchid-trout-70.hostingersite.com` | `deploy` branch, automatically |
| Live | `1oh1designllc.com` | Still on Hostinger AI Builder — not yet moved |

Staging exists so changes can be seen on real hosting before they reach
customers. Keep it. It earned its place the day it was created by catching a
honeypot bug that would have sent every enquiry silently to spam.

## The deploy branch

Generated, never edited. Each CI run replaces it wholesale, so a commit made
to it directly is gone on the next push to `main`. It holds the built site at
its root — `index.html`, `assets/`, `.htaccess` — which is exactly what
Hostinger drops into `public_html`.

Pointing Hostinger at `main` instead would publish `src/` and `package.json`,
because Hostinger checks out files and does not run a build.

## What CI refuses to publish

The job fails rather than deploying when:

- `index.html` is missing
- **`.htaccess` is missing.** Without it every route except the homepage
  returns the host's 404. The funnel points straight at `/fix-my-file`, so
  this is the highest-consequence file in the build, and it is a dotfile,
  which is the easiest kind to lose.
- `index.html` references an asset that is not in the output. Vite
  content-hashes filenames, so a build can change the CSS name while the JS
  name stays put. This check is the one that would have caught the unstyled
  release.

## Building locally

```bash
cd apps/web
npm run build        # writes dist/apps/web
```

`sitemap.xml` and `llms.txt` are regenerated first, from
`apps/web/tools/pages.js`. **Add a new page there** or it will be in neither
file — that is how `/fix-my-file`, the page the whole funnel points at, came
to be missing from the sitemap.

To serve a production build locally, remember a plain static server has no
`.htaccess`, so deep links 404. Load `/` and navigate in-app.

## Checking a deploy

- [ ] `/fix-my-file` typed directly into a fresh tab. A 404 means `.htaccess`
      did not survive.
- [ ] A nonsense URL such as `/asdf` shows the 404 page, not a blank screen.
- [ ] Headings render in Archivo.
- [ ] Submit the form and confirm it reaches `1oh1designllc@gmail.com`, and
      that Reply addresses the customer rather than Formspree. Check the
      **Inbox**, not just that the page said "Got it." — Formspree discards
      spam silently and still reports success.

## Rolling back

Revert the commit on `main` and push. CI rebuilds and Hostinger redeploys.
There is no database and no state, so rollback is just the previous build.

For something faster, hPanel → Advanced → GIT has a **Redeploy** button and a
list of past deployments.

## Still to do for the live domain

`1oh1designllc.com` is an AI Builder site, so it has no `public_html` to
deploy into. Moving it means deleting the AI Builder site and creating a
PHP/HTML one on that domain, then connecting Git the same way.

**Deleting the AI Builder site is not reversible**, and it cannot be rebuilt
from this repo. The original Horizons export is the only copy of what it was,
and it is in this repo's history.

## After the live switchover

- Set **Restrict Submissions to Domain** to `1oh1designllc.com` in the
  Formspree project. Not before: it would block staging.
- Set the Formspree project timezone to Eastern. It is on UTC.
- Delete the test submissions.
- Submit `https://1oh1designllc.com/sitemap.xml` to Google Search Console.
- Point the Will It Print? failure CTA at
  `https://1oh1designllc.com/fix-my-file`. That lives in the willitprint.io
  codebase, not here, and until it is done the funnel does not connect.
