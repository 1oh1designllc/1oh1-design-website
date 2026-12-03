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
