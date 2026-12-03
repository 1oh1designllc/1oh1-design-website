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
- [ ] **Formspree endpoint for the intake form.** The /fix-my-file page is
      built and the form works, but FORM_ENDPOINT at the top of
      src/pages/FixMyFilePage.jsx is empty. Until it is set, submitting opens
      a prefilled email instead of delivering to an inbox. Create a form at
      formspree.io (Jude already uses it on onezeroone.store) and paste the
      endpoint — nothing else needs changing. Test a real submission before
      launch.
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
- [ ] Confirm the ONE ZERO ONE case-study copy on the Work page; it is a draft.
- [ ] Two client logos: permission not yet requested.
- [ ] PAD WRK and the Fight Night kit are unfinished; add as case studies later.
- [ ] Tutorial videos: in progress, no home on the site yet.

## Confirm
- [ ] **Body and heading font is DM Sans, not Archivo.** DM Sans came in with
      the Horizons export and is still set for the whole site, in the @import
      at the top of src/index.css and two font-family declarations below it.
      Jude's brand notes call for Archivo. One line plus two declarations to
      switch, but it restyles every page, so not changed unilaterally.
      Archivo is more condensed and squarer in headlines, which suits the
      boxed layout; at body size the two are close.
- [ ] Turnaround time. "48 hours" belonged to the retired Quick Fix tier and is
      not stated anywhere on the site now.
- [ ] Does the no-fix-no-pay guarantee still apply under the flat $49? Kept on
      the homepage on the basis that nothing retracted it.
- [ ] "Twenty years" in the homepage copy, against 10+ recorded elsewhere.
- [ ] "In Connecticut" in the hero — fine to keep, or drop?
- [ ] Should the homepage sell the API and white-label tiers too, or stay on
      Free and Pro until those launch?

## Settled
- Build: code in this repo, not the Horizons builder.
- Intake: form plus Stripe payment link, collected before work starts.
- Email: MailerLite recommended, not yet set up.
- Logo redraw is priced as design work from $75, not the $49 fix.
- Animation directions: all four approved (CMYK registration hero, crop marks
  drawing in, hard-shadow cards, pass/fail checklist). Not built yet.
