# Moving 1oh1designllc.com onto the new site

Checked 2026-12-03 before any change was made.

## The one irreversible step

`1oh1designllc.com` is served by Hostinger AI Builder. To host real code on
it, that AI Builder site has to be deleted and a PHP/HTML site created on the
domain in its place.

**Deleting it cannot be undone, and it cannot be rebuilt from this repo.** The
Horizons export in this repo's history is the code, not the AI Builder
project. Also worth knowing: the account is out of Hostinger AI credits, so
that site cannot meaningfully be edited anyway.

## Email: checked, and it should be unaffected

`info@1oh1designllc.com` is a real Hostinger mailbox (Starter Business Email,
1/1 used, paid to 2027-06-27). It is the address on every page of the site and
the Reply-To on every form submission, so losing it would be worse than losing
the website.

Mail is carried by records that have nothing to do with which website the
domain serves. The website uses only the `ALIAS @` and `CNAME www` records.

DNS as it stood before the switchover:

| Type | Name | Priority | Content | TTL | Purpose |
| --- | --- | --- | --- | --- | --- |
| MX | @ | 5 | mx1.hostinger.com | 14400 | **email** |
| MX | @ | 10 | mx2.hostinger.com | 14400 | **email** |
| TXT | @ | 0 | `v=spf1 include:_spf.mail.hostinger.com ~all` | 3600 | **email** (SPF) |
| CNAME | hostingermail-a._domainkey | 0 | hostingermail-a.dkim.mail.hostinger.com | 300 | **email** (DKIM) |
| CNAME | hostingermail-b._domainkey | 0 | hostingermail-b.dkim.mail.hostinger.com | 300 | **email** (DKIM) |
| CNAME | hostingermail-c._domainkey | 0 | hostingermail-c.dkim.mail.hostinger.com | 300 | **email** (DKIM) |
| CNAME | autodiscover | 0 | autodiscover.mail.hostinger.com | 300 | email client setup |
| CNAME | autoconfig | 0 | autoconfig.mail.hostinger.com | 300 | email client setup |
| ALIAS | @ | 0 | 1oh1designllc.com.cdn.hstgr.net | 300 | website |
| CNAME | www | 0 | www.1oh1designllc.com.cdn.hstgr.net | 300 | website |

If mail ever stops after the switch, compare against this table and restore
whatever is missing. Nothing in the first eight rows should change.

## No URL is lost

The live AI Builder site links to `/`, `/portfolio`, `/about`, `/privacy` and
`/terms`. The new site serves all five, plus `/fix-my-file`, and any address
that does not match now lands on a real 404 page rather than a blank screen.

The old site also still shows `hello@1oh1design.com` — a domain the business
does not own — and social links pointing at the bare instagram.com,
linkedin.com and dribbble.com home pages. Both are already gone from the new
site.

## Order of operations

Do not reorder these. Each step is cheap to check and the next one depends on it.

1. **Screenshot the live site** for reference. It is the only record of what
   the AI Builder version looked like.
2. Delete the AI Builder site for `1oh1designllc.com`.
3. Create a PHP/HTML website on the domain. Do not upload anything.
4. hPanel → Advanced → GIT: connect the repo, branch `deploy`, directory
   `public_html`. Deploy.
5. Wait for SSL to issue. Until it does, the browser will warn. This is
   normal and usually minutes.
6. **Check mail still works** — send a message to `info@1oh1designllc.com`
   from an outside address and confirm it arrives.
7. Walk the deploy checklist in `DEPLOY.md`: `/fix-my-file` typed directly, a
   nonsense URL showing the 404 page, Archivo rendering, and a real form
   submission landing in the Formspree **Inbox**.
8. Only then merge `will-it-print` PR #1, which repoints the tool's CTA at
   `1oh1designllc.com/fix-my-file`. Merging earlier sends every failed check
   to a 404, at the moment a customer is most ready to pay.
9. Set **Restrict Submissions to Domain** to `1oh1designllc.com` in the
   Formspree project, and its timezone to Eastern.
10. Run a real failing file through willitprint.io end to end and confirm the
    intake form arrives prefilled.

## If it goes wrong

The site is static and deploys from the `deploy` branch, so re-deploying is a
button in hPanel. The staging site at
`hushed-darkorchid-trout-70.hostingersite.com` stays up throughout and is
unaffected by any of this — it is the fallback for checking whether a problem
is the build or the new hosting.

The AI Builder site is the only thing here that cannot be brought back.

---

## What actually happened, 2026-12-03

Recorded so the next attempt does not repeat it.

### The sequencing was wrong

The new PHP/HTML site was created **with the live domain attached**, then Git
was to be connected afterwards. That opens a window where the domain serves
an empty `public_html`.

Do it the other way round:

1. Create the new site on a **temporary** domain.
2. Connect Git, deploy, and verify it fully on that temporary address.
3. Only then move the live domain onto the finished site.

The downtime window then lasts seconds rather than as long as any step in
the middle takes. This matters more than it looks: the browser connection
dropped mid-way, and because the domain had already been moved, the site sat
empty until it could be picked up again.

### The AI Builder site was not deleted

hPanel offers **Change domain** alongside Delete. The old site was moved to
`poetic-purple-raven-21.hostingersite.com` instead of being destroyed, which
freed `1oh1designllc.com` and keeps the old placeholder as a rollback. There
was never a reason to delete it.

### Hostinger got stuck

The new site has been showing **"Domain is being connected"** for 13 hours.
While it is in that state the site is locked: its dashboard, GIT page and
File Manager all redirect back to hPanel's home, so neither Git nor a manual
upload is possible. This is a platform-side job that did not finish, not a
configuration mistake — it needs Hostinger support to clear it.

### DNS and email were never at risk

Checked again while the site was stuck. Every mail record is exactly as it
was before the switchover began: MX to mx1/mx2, the SPF TXT record, all three
DKIM CNAMEs, autodiscover and autoconfig. The website records are unchanged
too — `ALIAS @` and `CNAME www` still point at `*.cdn.hstgr.net`. The only
addition is an `A` record for `ftp`, created with the new site.

So the domain is pointing where it should. What has not happened is Hostinger
repointing that CDN hostname from the old Horizons app to the new site's
`public_html`, which is why the domain serves an empty page titled
"Hostinger Horizons".

---

## Done — 2026-12-03, 22:30 ET

`1oh1designllc.com` serves the real site, deployed from the `deploy` branch.

Hostinger support cleared the jammed domain job. The site had been down from
roughly 08:20 to 22:25 across the two stuck attempts.

Verified on the live domain, not assumed:

- All six routes return 200, and `/fix-my-file` typed directly loads, so
  `.htaccess` is in force.
- An unknown address shows the 404 page.
- `.htaccess` itself is not served (403).
- `sitemap.xml` lists all six URLs on the live domain, `/fix-my-file`
  included.
- Archivo loads; the Hostinger Horizons template banner is gone.
- A real submission through the live form arrived in the Formspree **Inbox**,
  not Spam.
- The Will It Print? hand-off works: `5.00 × 7.00 in` from the tool matched
  the Postcard `5 × 7 in` option and filled the product, size and notes.
- willitprint.io's deployed bundle now points at
  `https://1oh1designllc.com/fix-my-file` and no longer references
  `/fix.html`.

Formspree project timezone set to America/New_York.

### Still open

- **Restrict Submissions to Domain** is deliberately NOT set. Setting it to
  `1oh1designllc.com` would block the staging site, which is what caught the
  honeypot bug that was sending every enquiry to spam. Worth keeping staging
  usable; revisit if spam appears.
- Test submissions are still in the Formspree inbox and can be deleted.
- The old AI Builder placeholder survives on a temporary domain. It is the
  only copy of the previous site and costs nothing to keep.

### What to take from it

Hostinger's domain-attach job failed twice on this account, once for 13
hours. If it has to be done again, expect it to need support, and move the
domain only once the destination is built and verified — which is what
finally happened here.
