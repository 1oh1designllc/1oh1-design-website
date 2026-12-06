# Open Questions

## Blocking launch
- [ ] **Legal review of /privacy and /terms.** Live and unreviewed, by
      decision: Jude would rather have some protection than none while a
      review is arranged, and review may take a while. Revisit, do not drop. Hardest parts to get
      right, worth pointing a reviewer at directly:
      - the no-fix-no-pay guarantee, and what "print-ready" commits him to
      - the liability cap at the job price, against the cost of a print run
      - the Will It Print? disclaimer: a tool that answers "will it print?"
        and is wrong is the obvious claim risk
      - whether a Connecticut single-member LLC needs anything else stated
      Free review options looked up: UConn Law's Transactional Law Clinic and
      its IP & Entrepreneurship Clinic (both free, Connecticut businesses,
      eligibility screening), and the Connecticut Bar Association's free
      30-minute Zoom advice clinics.
      Must be added to the Privacy Policy when they go live: the MailerLite
      newsletter, and analytics of any kind. The site runs neither today and
      the policy says so.
- [ ] **LinkedIn account** for 1OH1 Design, to sit alongside YouTube. The
      buyers for a $49 fix and retainer work are marketing managers, print
      buyers and agencies, and that is where they are. Instagram deliberately
      skipped for now (designers watching designers), Dribbble and Behance
      skipped entirely for this funnel.

## Do next
- [ ] **The three before/after examples are still placeholders.** Now shown on
      both the homepage and /fix-my-file, so this is the weakest thing a
      customer sees on the page that asks for $49. Upload-only: drop the six
      named files into apps/web/public/work/ and they appear on the next
      deploy, no code change. Filenames in docs/WORK-ASSETS.md.
- [ ] **Decide on "Restrict Submissions to Domain"** in the Formspree project.
      Left unset on purpose: it would block the staging site, which is what
      caught the honeypot bug. Set it only if spam actually appears.
- [ ] Delete the test submissions from the Formspree inbox.

## Content
- [ ] Before/after artwork: match the treatment used in the tutorial videos,
      for continuity between what someone watches and the page it sends them
      to. Waiting on frames from the first video to copy the styling, and on
      whether the markup is the tool's annotated preview or Jude's own.
      First three videos cover the same three problems as the page examples
      (bleed, low-res logo, RGB), so the page can lead with whichever video
      is live.
- [ ] Two client logos: permission not yet requested.
- [ ] PAD WRK and the Fight Night kit are unfinished; add as case studies later.
- [ ] **Embed the first tutorial video** once it is published. The channel
      exists and is linked in the footer; nothing is uploaded yet.
      Channel: https://www.youtube.com/@1OH1Design
      Channel ID: UC8kRrP3MVF_K5ULBZg9Zt0Q
      Feed: https://www.youtube.com/feeds/videos.xml?channel_id=UC8kRrP3MVF_K5ULBZg9Zt0Q
      The channel ID is what an auto-updating list of videos would read, if
      the site ever shows more than one.

## Confirm
- [ ] Nothing outstanding.

## Settled
- Turnaround is 48 hours, and the site says so -- worded "usually within 48
  hours" on the homepage and /fix-my-file, not as a guarantee. The Terms
  disclaim guaranteed turnarounds unless agreed in writing per job, so a flat
  promise on the page would have contradicted them, and a hard deadline is
  risky for a one-person shop working evenings. The Terms now name the 48
  hours as normal pace rather than staying silent about a claim the site makes.
- YouTube channel created: @1OH1Design, linked from the footer. Chosen as the
  primary channel because it is the only one that is also a search engine --
  "why did my file print blurry" keeps finding a video for years -- and
  because it gives an embeddable player for the site.
- Google Search Console verified (HTML file method -- the token file lives at
  apps/web/public/googlec1caebfec87a243a.html and must not be deleted) and
  the sitemap submitted, 2026-12-04.
- Live on 1oh1designllc.com from 2026-12-03, deployed from the `deploy`
  branch, verified end to end including a real submission reaching the
  Formspree Inbox. See docs/DOMAIN-SWITCHOVER.md.
- Will It Print? CTA now points at https://1oh1designllc.com/fix-my-file
  (will-it-print PR #1, merged and deployed). The hand-off fills the intake
  form from the check's product, size and flagged issues.
- Formspree project timezone set to America/New_York.
- Font is Archivo, as the brand notes call for. Requested from Google Fonts
  as a variable range (wght@400..900) rather than fixed cuts, because the
  site uses 400/500/600/700/900 and the old DM Sans request stopped at 700,
  so every font-black heading was being synthesised by the browser.
- Turnaround time stays off the page for now. Nothing on the site states one,
  so nothing to remove — but a customer will ask, so have an answer ready.
- No-fix-no-pay applies at the flat $49. The homepage and /fix-my-file both
  say so, and the Terms describe it. Confirmed, not assumed.
- Twenty years in print is correct. The 10+ recorded elsewhere was stale.
- "In Connecticut" removed from the About page and its meta description.
  Deliberately kept in /privacy and /terms, where it identifies the legal
  entity and sets Connecticut as the governing law.
- ONE ZERO ONE case-study copy approved as written.
- Homepage sells Free and Pro only until the other tiers launch. See
  docs/PRICING.md for what the API and white-label tiers would need when
  they do.
- Build: code in this repo, not the Horizons builder.
- Intake: form plus Stripe payment link, collected before work starts.
- Email: MailerLite recommended, not yet set up.
- Logo redraw is priced as design work from $75, not the $49 fix.
- Animation directions: all four approved (CMYK registration hero, crop marks
  drawing in, hard-shadow cards, pass/fail checklist). Not built yet.
