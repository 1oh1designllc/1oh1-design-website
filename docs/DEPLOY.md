# Deploying to Hostinger

The site is a static build: HTML, CSS, JS and images. No server-side code, no
database, no Node on the host. Anything that can serve files can serve it.

## Build it

```bash
cd apps/web
npm run build        # writes dist/apps/web at the repo root
```

That regenerates `sitemap.xml` and `llms.txt` from `apps/web/tools/pages.js`
first, then builds. The whole thing is about 670 KB.

What ends up in `dist/apps/web`:

| File | Why it matters |
| --- | --- |
| `index.html` | The only HTML file. Every route renders from it. |
| `assets/*.js`, `assets/*.css` | Content-hashed, so the names change on every meaningful edit. Old names must not be left behind. |
| `.htaccess` | **Load-bearing.** Without it every page except the homepage returns 404. |
| `favicon.svg`, `robots.txt`, `sitemap.xml`, `llms.txt` | |
| `work/ozo/*.webp` | Case-study images. |

## The one thing that breaks this

`.htaccess` rewrites every unknown path to `index.html` so React Router can
handle it:

```apache
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [L]
```

Without it, `1oh1designllc.com` works and `1oh1designllc.com/fix-my-file`
returns the host's 404 page. The funnel points straight at that URL, so this
is the single highest-consequence file in the upload.

It is also the easiest to lose: it starts with a dot, so file managers hide it
by default and some zip extractors skip it. **Turn on "show hidden files" in
Hostinger's File Manager and confirm it is there before you call the deploy
done.**

## Upload

1. **Back up what is live first.** In hPanel's File Manager, select everything
   in `public_html`, compress it to a zip, and download that zip. If the new
   site misbehaves you can put the old one back in a minute. Do not skip this:
   the current site was built in Hostinger Horizons and you cannot rebuild it
   from this repo.
2. Delete the old contents of `public_html`, or move them into a `_old/`
   folder. Leaving them in place is what causes a stale asset to be served
   alongside a new `index.html`.
3. Upload `1oh1-site-deploy.zip` into `public_html` and extract it there.
   Check that `index.html` sits directly in `public_html`, not inside a
   nested folder.
4. Turn on hidden files and confirm `.htaccess` is present.
5. Delete the uploaded zip from the server.

## Check it worked

Do these in order. Stop at the first failure.

- [ ] `1oh1designllc.com` loads and is styled. Unstyled means the CSS did not
      upload or the path is wrong.
- [ ] Go straight to `1oh1designllc.com/fix-my-file` in a fresh tab — typed,
      not clicked. A 404 here means `.htaccess` is missing or ignored.
- [ ] Same for `/about`, `/portfolio`, `/privacy`, `/terms`.
- [ ] A nonsense URL such as `/asdf` shows the 404 page, not a blank screen
      and not the host's error page.
- [ ] Headings render in Archivo, not a system sans.
- [ ] **Submit the Fix my file form for real.** This could never be tested in
      the preview, because the Claude artifact sandbox blocks outbound
      requests. It is the main reason to deploy. Check the mail arrives at
      `1oh1designllc@gmail.com` and that hitting Reply addresses the customer.
- [ ] Open the site on a phone. Confirm no page drags sideways.

## After it is live

- Set **Restrict Submissions to Domain** to `1oh1designllc.com` in the
  Formspree project settings. It could not be set earlier without blocking
  the preview. This cuts off-site spam.
- Set the Formspree project timezone to Eastern so submission timestamps read
  in local time instead of UTC.
- Delete the `DIAGNOSTIC — ignore` test submission.
- Submit `https://1oh1designllc.com/sitemap.xml` in Google Search Console.
- Point the Will It Print? failure CTA at `https://1oh1designllc.com/fix-my-file`.
  That lives in the willitprint.io codebase, not this repo, and until it is
  done the funnel does not connect.

## Redeploying later

Same steps, with one addition: **delete the old `assets/` folder before
extracting the new one.** Filenames are content-hashed, so a new build does
not overwrite the old files, it sits beside them. They are harmless but they
accumulate.

## If something is wrong

Put the backup zip back. The site is static, so rollback is just replacing
files — there is no database to migrate and no state to lose.
