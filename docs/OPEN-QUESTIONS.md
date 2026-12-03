# Open Questions

## Blocking launch
- [ ] **Legal review of /privacy and /terms.** Both pages are now written and
      live in the repo, drafted from Jude's own stated terms. They have NOT
      been reviewed by a lawyer. Jude is arranging that. Hardest parts to get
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
- [ ] **Test a real submission on the live domain.** The endpoint is set and
      confirmed working (a direct POST returns 200 {"ok":true}), but it
      CANNOT be tested from the Claude artifact preview: that sandbox blocks
      fetch to every other host by design, so the form will always report a
      failed send there. This is the first thing to check after deploying.
      Form: "Fix my file — job requests", 1OH1 Design project, endpoint
      https://formspree.io/f/xbgyrrjr, notifying 1oh1designllc@gmail.com.
      Free plan limits worth knowing: 50 submissions a month, 2 linked
      emails (both used), and no file uploads — which is why the form asks
      for a link to the artwork rather than the file itself.
      After launch, set "Restrict Submissions to Domain" to
      1oh1designllc.com in the project settings to cut off-site spam. It
      cannot be set earlier without blocking the preview.
- [ ] **Point the Will It Print? failure CTA at /fix-my-file.** That lives in
      the willitprint.io app, not this repo, so it has to be changed there.
      Without it the funnel does not actually connect.
- [ ] **Real social URLs**, or leave them off. The export pointed the Instagram,
      LinkedIn and Dribbble icons at those sites' home pages rather than Jude's
      profiles, so the icons are gone for now. There is a ONE ZERO ONE Instagram
      (@onezeroone.store) but no known 1OH1 Design account.

## Content
- [ ] Before/after artwork for the three fix examples — Jude digging this out.
      See public/work/README.md for filenames and export notes.
- [ ] Two client logos: permission not yet requested.
- [ ] PAD WRK and the Fight Night kit are unfinished; add as case studies later.
- [ ] Tutorial videos: in progress, no home on the site yet.

## Confirm
- [ ] Nothing outstanding.

## Settled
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
