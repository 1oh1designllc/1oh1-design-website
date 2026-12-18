import React from 'react';
import LegalLayout, { Section, P, List } from '../components/LegalLayout.jsx';

/**
 * DRAFT — not reviewed by a lawyer. Written from Jude's stated terms in
 * docs/PRICING.md: flat $49 fix, design from $75 / $200 / $450+, Stripe up
 * front, non-refundable once work begins, the no-fix-no-pay guarantee, 7-day
 * problem reporting, 30-day file deletion, 50% deposit and 2 revision rounds
 * on custom work.
 *
 * Sections a lawyer should look at hardest: the guarantee, the liability cap,
 * and the Will It Print? disclaimer.
 *
 * Change the LAST_UPDATED date below whenever the terms themselves change.
 * A legal page that quietly changes under an old date is worse than one that
 * is out of date honestly.
 */
const LAST_UPDATED = 'December 6, 2026';

const TermsPage = () => (
  <LegalLayout
    path="/terms"
    title="Terms of Use"
    description="The terms you agree to when you send a file to 1OH1 Design LLC or buy design work."
    lastUpdated={LAST_UPDATED}
  >
    <Section heading="Who you are dealing with">
      <P>
        These terms are between you and 1OH1 Design LLC, a one-person design studio in Connecticut, USA.
        Sending me a file, or paying for work, means you accept them. Throughout, &quot;I&quot; means 1OH1
        Design LLC.
      </P>
    </Section>

    <Section heading="What I do">
      <List>
        <li>
          <strong className="text-foreground">Fix my file, flat $49.</strong> I take artwork that is not
          ready for print and make it ready: bleed, crop marks, RGB to CMYK, resizing and refitting. You get
          a press-ready PDF and a short note on what was wrong.
        </li>
        <li>
          <strong className="text-foreground">Design work.</strong> Basic from $75, custom projects from
          $200, logo work from $450. Quoted per project before anything starts.
        </li>
        <li>
          <strong className="text-foreground">Will It Print?</strong> A free file checker, with a paid
          unlimited tier. Covered in its own section below.
        </li>
      </List>
    </Section>

    <Section heading="How a job works">
      <P>
        You send the file and the details. I look at it and email you back what is wrong and what it will
        cost. If you reply to approve it, I send a Stripe payment link. Work starts once payment clears, and
        you get the finished file by email or download link. Nothing begins before you have seen the price
        and agreed to it.
      </P>
    </Section>

    <Section heading="Paying">
      <P>
        Payment goes through Stripe and is collected before work starts. Custom projects run on a 50%
        deposit, with the balance due on completion. Prices on this site are in US dollars and may change,
        but never for a job already quoted and agreed.
      </P>
    </Section>

    <Section heading="The guarantee">
      <P>
        If I cannot make your file print-ready for the size and printer specifications you gave me, you do
        not pay. That is the deal, and I will tell you plainly when a file is beyond fixing rather than
        bill you for trying.
      </P>
      <P>
        The guarantee rests on the specifications you supply. If the size, the printer or the requirements
        change after the work is done, that is new work.
      </P>
    </Section>

    <Section heading="Refunds">
      <P>
        Outside of the guarantee above, payments are not refundable once work has begun, because what you
        are buying is my time. If I fail to deliver what was agreed, you get your money back.
      </P>
    </Section>

    <Section heading="If something is wrong, tell me within 7 days">
      <P>
        Check the file when you get it. If something is not right, email me within 7 days of delivery and I
        will put it right. After 7 days I will still help where I can, but it may be chargeable. This matters
        more than it sounds: once a job has gone to press, nobody can unprint it.
      </P>
    </Section>

    <Section heading="Revisions">
      <P>
        Custom design projects include two rounds of revisions. Further rounds are quoted before they start.
        A fix is not a design service: if you want the artwork changed rather than made print-ready, that is
        design work and is priced as such.
      </P>
    </Section>

    <Section heading="The artwork you send me">
      <P>
        You confirm that you own the artwork you send, or have permission to use it, and that having me work
        on it does not infringe anyone else&apos;s rights. I have no way to check that, so I rely on you. If
        a claim arises because that was not true, it is yours to deal with.
      </P>
      <P>
        If I can see that a file is somebody else&apos;s copyrighted work or trademark and you have no right
        to it, I will decline the job and refund you.
      </P>
    </Section>

    <Section heading="Who owns the finished work">
      <P>
        For a file fix, the artwork was always yours and stays yours. For design work I create, ownership
        transfers to you once the project is paid in full. Until then it is mine.
      </P>
      <P>
        I would like to show work in my portfolio. If you would rather I did not, say so and I will not.
      </P>
    </Section>

    <Section heading="Your files">
      <P>
        I delete the files you send 30 days after the job is finished. Keep your own copy. The Privacy
        Policy covers the rest of what I hold and for how long.
      </P>
    </Section>

    <Section heading="What I cannot promise">
      <P>Honest limits, stated up front rather than buried:</P>
      <List>
        <li>
          A low-resolution image cannot be &quot;fixed&quot;. There is no detail in the file to recover. I
          will offer a replacement image, a smaller print size, or redrawing it as design work.
        </li>
        <li>
          Printers vary. A file prepared correctly for one press and one paper stock may still look
          different somewhere else. Color on paper will never exactly match color on a screen.
        </li>
        <li>
          I am not responsible for your printer&apos;s work, their schedule, or their mistakes.
        </li>
        <li>
          Most files come back within 48 hours and the site says so, but that is my normal pace rather
          than a promise. I cannot guarantee a turnaround unless I have agreed one with you in writing
          for your specific job.
        </li>
      </List>
    </Section>

    <Section heading="Will It Print?">
      <P>
        The checker is a tool, not a warranty. It catches the problems it knows how to look for, and it runs
        in your browser on the file you give it. It cannot know your printer&apos;s house requirements, and
        a file that passes every check can still come back wrong for a reason the tool never saw.
      </P>
      <P>
        Use it as a first pass, not as a sign-off. Your printer&apos;s own preflight is the one that counts.
        Paid plans renew until you cancel, and you can cancel any time; cancelling stops the next payment
        rather than refunding the current period.
      </P>
    </Section>

    <Section heading="Liability">
      <P>
        If I get something wrong, what you can recover from me is limited to what you paid me for that job.
        I am not liable for the cost of a print run, lost business, lost profit or knock-on costs. For a $49
        service that is the only arrangement that makes sense, and it is why the 7-day window above matters:
        tell me before you print, not after.
      </P>
      <P>Nothing here limits liability that cannot legally be limited.</P>
    </Section>

    <Section heading="Governing law">
      <P>
        These terms are governed by the laws of the State of Connecticut, USA.
      </P>
    </Section>

    <Section heading="Changes">
      <P>
        I may update these terms. The date at the top tells you when they last changed. Whatever terms were
        in force when you booked a job are the terms for that job.
      </P>
    </Section>

    <Section heading="Contact">
      <P>Questions: info@1oh1designllc.com.</P>
    </Section>
  </LegalLayout>
);

export default TermsPage;
