import React from 'react';
import LegalLayout, { Section, P, List } from '../components/LegalLayout.jsx';

/**
 * DRAFT — not reviewed by a lawyer. Written from Jude's stated terms in
 * docs/PRICING.md. See docs/OPEN-QUESTIONS.md before launch.
 *
 * Only describes what the site actually does today. Two things must be added
 * when they go live:
 *   - the MailerLite newsletter, once there is a signup form
 *   - analytics of any kind, which the site currently does not run
 */
const LAST_UPDATED = 'November 30, 2026';

const PrivacyPage = () => (
  <LegalLayout
    path="/privacy"
    title="Privacy Policy"
    description="What 1OH1 Design LLC collects, why, and how long it is kept."
    lastUpdated={LAST_UPDATED}
  >
    <Section heading="Who you are dealing with">
      <P>
        This site is run by 1OH1 Design LLC, a one-person design studio in Connecticut, USA. Throughout this
        policy, &quot;I&quot; means 1OH1 Design LLC. You can reach me at info@1oh1designllc.com.
      </P>
    </Section>

    <Section heading="What I collect">
      <P>Only what I need to do the work:</P>
      <List>
        <li>
          <strong className="text-foreground">What you send me.</strong> Your name, your email address, the
          artwork or the link to it, and the job details you give me: what you are printing, the size and
          quantity, the printer if you know it, your deadline, and any notes.
        </li>
        <li>
          <strong className="text-foreground">What we email each other.</strong> Our correspondence, kept so
          I have a record of what was agreed.
        </li>
        <li>
          <strong className="text-foreground">Payment records.</strong> What you paid and for what. I never
          see or hold your card details; see Payments below.
        </li>
      </List>
      <P>
        I do not run advertising trackers or analytics on this site, and I do not set cookies to follow you
        around. I do not buy personal information about you, and I do not sell, rent or trade yours.
      </P>
    </Section>

    <Section heading="Will It Print? runs in your browser">
      <P>
        The free file checker at willitprint.io does its work on your own machine. Your artwork is not
        uploaded to a server to be checked, so for a check alone, I never receive your file at all. If you
        later send the file to me to fix, that is a separate thing and this policy covers it.
      </P>
    </Section>

    <Section heading="Payments">
      <P>
        Payments run through Stripe. You enter your card details with Stripe, not with me, and I never see
        or store them. I see only what Stripe shows me: that a payment succeeded, the amount, and the name
        and email attached to it. Stripe handles that information under its own privacy policy.
      </P>
    </Section>

    <Section heading="Who else is involved">
      <P>
        A few services make this possible. Each one only ever gets the minimum it needs, and none of them
        get your information to use for their own marketing:
      </P>
      <List>
        <li>Stripe, for taking payment.</li>
        <li>Hostinger, which hosts this website.</li>
        <li>My email provider, for our correspondence.</li>
        <li>
          Whatever service you use to send me a file, if you share a link from Google Drive, Dropbox or
          WeTransfer. That is your account and your settings, not mine.
        </li>
      </List>
      <P>
        I may also have to share information if the law requires it. If that ever happened, I would tell you
        unless I were legally barred from doing so.
      </P>
    </Section>

    <Section heading="How long I keep things">
      <List>
        <li>
          <strong className="text-foreground">Your artwork: 30 days after the job is finished.</strong> Then
          it is deleted. If you want it kept longer, ask, and keep your own copy regardless.
        </li>
        <li>
          <strong className="text-foreground">Emails and job records:</strong> kept while they are useful for
          running the business and meeting tax and accounting obligations.
        </li>
        <li>
          <strong className="text-foreground">Payment records:</strong> kept as long as the law requires.
        </li>
      </List>
    </Section>

    <Section heading="What you can ask for">
      <P>
        Email me at info@1oh1designllc.com and I will tell you what I hold about you, correct it if it is
        wrong, or delete it. Depending on where you live you may have a formal right to these things; I will
        act on the request either way. I will not make the service worse for you for having asked.
      </P>
      <P>
        One honest limit: once a job is paid and done, I may need to keep the payment record even if you ask
        me to delete everything else, because tax rules require it.
      </P>
    </Section>

    <Section heading="Children">
      <P>
        This is a service for businesses and adults. It is not aimed at children, and I do not knowingly
        collect information from anyone under 13.
      </P>
    </Section>

    <Section heading="Changes">
      <P>
        If this policy changes, the date at the top changes with it. If a change really matters, I will say
        so rather than hope you notice.
      </P>
    </Section>

    <Section heading="Contact">
      <P>
        Questions about any of this: info@1oh1designllc.com.
      </P>
    </Section>
  </LegalLayout>
);

export default PrivacyPage;
