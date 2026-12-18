import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, ShieldCheck, Trash2, MessageSquare, User } from 'lucide-react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FixExamples from '../components/FixExamples.jsx';

/**
 * The money page: where the Will It Print? "needs help" CTA should land.
 *
 * Submissions go to the "Fix my file — job requests" form in the 1OH1 Design
 * project on Formspree, which notifies 1oh1designllc@gmail.com. If this is
 * ever blanked, the form falls back to opening a prefilled email to
 * CONTACT_EMAIL rather than silently dropping what the customer typed.
 */
const FORM_ENDPOINT = 'https://formspree.io/f/xbgyrrjr';

const CONTACT_EMAIL = 'info@1oh1designllc.com';

const steps = [
  { number: '01', title: 'Send the file', description: 'Fill in the form below with a link to your artwork and what you are printing.' },
  { number: '02', title: 'I confirm the price', description: 'I open it, find what is wrong, and email you back what it costs. Usually the flat $49.' },
  { number: '03', title: 'Get a print-ready PDF', description: 'Pay the Stripe link, and the fixed file usually comes back within 48 hours, with a short note on what was wrong.' }
];

const trust = [
  { icon: ShieldCheck, title: 'No fix, no pay', description: 'If I cannot make your file print-ready for the size and printer specs you gave me, you do not pay.' },
  { icon: User, title: 'You deal with me', description: 'One designer, 20 years in print. The person who opens your file is the person who fixes it.' },
  { icon: MessageSquare, title: 'Told in plain English', description: 'Every fix comes back with a note on what was wrong, so it does not happen to your next job.' },
  { icon: Trash2, title: 'Files deleted in 30 days', description: 'Your artwork is removed 30 days after the job is finished. Keep your own copy.' }
];

const TRAVEL_MAX = 24;

// Horizontal plate travel, and whether this is a phone. Travel is capped to
// the container's side gutter (px-4 / sm:px-6 / lg:px-8) so the h1's negative
// margin can never reach past the screen edge, and is zero below 640px.
const measureHero = () => {
  const w = typeof window === 'undefined' ? 1280 : window.innerWidth;
  const narrow = w < 640;
  const gutter = narrow ? 16 : w < 1024 ? 24 : 32;
  return {
    narrow,
    travel: narrow ? 0 : Math.max(6, Math.min(TRAVEL_MAX, gutter, Math.round(w * 0.04)))
  };
};

// The same sizes Will It Print? offers, grouped by its product types and read
// off the live tool so the two stay in step. Someone who has just had a file
// checked should find the size they picked there waiting here. Custom is last
// because the tool has no preset sizes behind it, and choosing it reveals a
// text field instead.
const SIZE_GROUPS = [
  { label: 'Business card', sizes: ['3.5 × 2 in'] },
  { label: 'Postcard', sizes: ['4 × 6 in', '5 × 7 in'] },
  { label: 'Flyer', sizes: ['8.5 × 11 in', '5.5 × 8.5 in'] },
  { label: 'Brochure', sizes: ['11 × 8.5 in', '14 × 8.5 in', '17 × 11 in'] },
  { label: 'Poster', sizes: ['11 × 17 in', '17 × 22 in', '18 × 24 in', '24 × 36 in'] },
  { label: 'Sticker', sizes: ['3 × 3 in'] }
];

const CUSTOM_SIZE = 'Something else';

const BLANK = {
  name: '', email: '', fileLink: '', printing: '', size: '',
  sizeCustom: '', printer: '', deadline: '', notes: ''
};

// --- Hand-off from Will It Print? --------------------------------------------
//
// The tool's "Fix my file" button arrives here with the check's context in the
// query string: file, size, method and issues. The artwork itself never
// travels -- Will It Print? runs entirely in the browser by design and the
// file never leaves it -- but everything the customer already told the tool
// does, so they should not have to type any of it twice.
//
// Sizes need parsing rather than string matching. The tool formats them with
// toFixed(2), so a 3.5 x 2 business card arrives as "3.50 × 2.00 in" and an
// exact-string lookup against the dropdown would miss every time and silently
// leave the field empty.
const DIMS = (raw) => {
  const nums = String(raw ?? '').match(/\d+(?:\.\d+)?/g);
  return nums && nums.length >= 2 ? [parseFloat(nums[0]), parseFloat(nums[1])] : null;
};

const matchSize = (raw) => {
  const want = DIMS(raw);
  if (!want) return null;
  const near = (a, b) => Math.abs(a - b) < 0.02;
  const options = SIZE_GROUPS.flatMap((g) => g.sizes.map((s) => ({ size: s, product: g.label, d: DIMS(s) })));
  // Same orientation wins before a rotated match, otherwise an 11 x 8.5
  // brochure would match the 8.5 x 11 flyer turned sideways and be filed
  // as the wrong product.
  return (
    options.find((o) => o.d && near(o.d[0], want[0]) && near(o.d[1], want[1])) ||
    options.find((o) => o.d && near(o.d[0], want[1]) && near(o.d[1], want[0])) ||
    null
  );
};

const prefillFromCheck = (search) => {
  const q = new URLSearchParams(search);
  const file = q.get('file');
  const size = q.get('size');
  const method = q.get('method');
  const issues = q.get('issues');
  if (!file && !size && !method && !issues) return null;

  const matched = size ? matchSize(size) : null;
  const notes = [
    file && `File from the print check: ${file}`,
    method && `Printing method: ${method}`,
    issues && `Flagged by Will It Print?: ${issues}`
  ].filter(Boolean).join('\n');

  return {
    // A matched size also names the product, so "What are you printing?"
    // fills itself from the same parse.
    printing: matched ? matched.product : '',
    size: matched ? matched.size : size ? CUSTOM_SIZE : '',
    sizeCustom: matched ? '' : size || '',
    notes
  };
};

// Formspree shows each key it is sent as the field name in the notification
// email, so the keys below are written the way they should read in an inbox.
//
// The four lowercase ones are Formspree's own special fields and have to be
// spelled exactly like this: `subject` becomes the email's Subject header and
// `email` its Reply-To, so hitting Reply in the inbox answers the customer
// directly. These replaced the older _subject and _replyto names, which are
// now ignored. The honeypot is still _gotcha.
const toSubmission = (form) => ({
  subject: `Fix my file — ${form.printing || 'print job'}${form.name ? ` (${form.name})` : ''}`,
  email: form.email,
  name: form.name,
  message: form.notes || '(none)',
  'File link': form.fileLink || '(will email the file separately)',
  Printing: form.printing,
  'Finished size': form.size === CUSTOM_SIZE ? form.sizeCustom : form.size,
  Printer: form.printer || '(not known)',
  Deadline: form.deadline || '(none given)',
  'Agreed to Terms of Use': 'Yes'
});

const FixMyFilePage = () => {
  const reduceMotion = useReducedMotion();
  // Computed in the initial state rather than an effect, so the fields are
  // already filled on the first paint and nothing visibly jumps.
  const [carried] = useState(() =>
    typeof window === 'undefined' ? null : prefillFromCheck(window.location.search)
  );
  const [form, setForm] = useState(() => ({ ...BLANK, ...(carried || {}) }));
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  // Honeypot. Hidden from people and from screen readers; only bots fill it.
  const [trap, setTrap] = useState('');

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  const scrollToForm = () => {
    const target = document.getElementById('send');
    if (!target) return;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const asText = () =>
    [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `File link: ${form.fileLink || '(will email the file separately)'}`,
      `Printing: ${form.printing}`,
      `Size: ${form.size === CUSTOM_SIZE ? form.sizeCustom : form.size}`,
      `Printer: ${form.printer || '(not known)'}`,
      `Deadline: ${form.deadline || '(none given)'}`,
      '',
      'Notes:',
      form.notes || '(none)',
      '',
      'Agreed to the Terms of Use, including the refund and problem-reporting policy.'
    ].join('\n');

  // Hands the filled-in form to the customer's mail app. Used both when no
  // endpoint is configured and as the escape hatch after a failed send.
  const emailInstead = () => {
    const subject = encodeURIComponent(`Fix my file — ${form.printing || 'print job'}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(asText())}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!agreed || status === 'sending') return;

    // No endpoint configured: hand the answers to the customer's mail client
    // rather than silently dropping them.
    // Deliberately does not claim "sent": opening a mail app is not proof
    // that anything was sent, and the customer still has to press send.
    if (!FORM_ENDPOINT) {
      emailInstead();
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        // _gotcha is sent ONLY when a bot has actually filled it. Formspree
        // treats the field as tripped when the key is present at all, not
        // when it holds a value: sending _gotcha:"" marked every submission
        // as spam. Formspree then discards spam silently and still answers
        // 200, so the customer saw "Got it." and nothing reached the inbox.
        // Verified on staging -- identical payloads, one with the empty key
        // and one without, landed in Spam and Inbox respectively.
        body: JSON.stringify({ ...toSubmission(form), ...(trap ? { _gotcha: trap } : {}) })
      });
      if (!response.ok) throw new Error(`Form responded ${response.status}`);
      setStatus('sent');
      setForm(BLANK);
      setAgreed(false);
    } catch {
      setStatus('error');
    }
  };

  // text-base is load-bearing, not styling. Tailwind's preflight sets
  // font-size:100% on form controls, so without it every input inherited the
  // label's text-sm and rendered at 14px — under the 16px threshold at which
  // iOS Safari zooms the page on focus. Once it zooms, the whole page can be
  // panned sideways. font-normal / normal-case / tracking-normal stop typed
  // text inheriting the label's bold, uppercase, wide-tracked treatment.
  // min-w-0 and max-w-full are load-bearing on mobile Safari, not styling.
  // Measured on an iPhone: input[type=date] rendered 20px wider than the
  // screen, which made the whole document 20px over and let the page be
  // dragged sideways. Safari sizes that control from its own date fields and
  // will not take it below that intrinsic width from w-full alone.
  //
  // text-base is load-bearing too. Tailwind's preflight sets font-size:100%
  // on form controls, so without it every input inherited the label's text-sm
  // and rendered at 14px — under the 16px threshold at which iOS Safari zooms
  // the page on focus. font-normal / normal-case / tracking-normal stop typed
  // text inheriting the label's bold, uppercase, wide-tracked treatment.
  const field = 'block w-full min-w-0 max-w-full border-2 border-foreground bg-background px-4 py-3 text-base font-normal normal-case tracking-normal text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-4 focus:ring-foreground/20';
  // Grid items default to min-width:auto and will not go below their
  // content's minimum, so the columns need min-w-0 as well as the fields.
  const label = 'flex flex-col gap-2 min-w-0 text-sm font-bold uppercase tracking-widest';
  const optional = <span className="font-normal normal-case tracking-normal text-muted-foreground"> — optional</span>;

  // CMYK plates sliding into register, the treatment approved from the mockup.
  //
  // Phones get NO horizontal travel. Clipping is not dependable here: Safari
  // composites an element carrying both a blend mode and a transform onto its
  // own layer, and such a layer can escape an ancestor's clip, widening the
  // document so the whole page drags sideways. Jude hit exactly that, at the
  // top of this page, with zoom ruled out, through two attempts at containing
  // it. Below 640px the plates slip vertically instead. Misregistration reads
  // the same either way, and a vertical slip cannot produce sideways drag.
  //
  // Wider screens keep the horizontal slip, where it measures safely inside
  // the viewport: the h1 pads itself by the travel distance so the plates move
  // through space it already occupies, with the padding cancelled by an equal
  // negative margin so the headline still aligns with the paragraph below.
  // Travel is capped to the container gutter (px-4 / sm:px-6 / lg:px-8) so
  // that negative margin can never push past the screen edge.
  // Measured in the initial state, not in an effect. Framer Motion captures
  // `initial` on the very first render, so computing this afterwards left the
  // first frame using the desktop offset — a phone still got one frame of
  // 24px horizontal slip, which is the whole bug.
  const [{ travel, narrow }, setMetrics] = useState(measureHero);
  useEffect(() => {
    const onResize = () => setMetrics(measureHero());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // ratio is each plate's share of the travel, so no plate exceeds the
  // padding. On a phone every plate is redirected to the y axis, where
  // `narrowY` gives the three distinct offsets so they stay legible as
  // separate inks rather than landing on top of each other.
  const plate = (axis, ratio, narrowY) => {
    if (reduceMotion) return {};
    const movement = narrow ? { y: narrowY } : { [axis]: Math.round(travel * ratio) };
    return {
      initial: movement,
      animate: { x: 0, y: 0 },
      transition: { duration: 1.4, ease: 'easeOut' }
    };
  };

  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://1oh1designllc.com/fix-my-file" />
        <title>Fix My File - 1OH1 Design LLC</title>
        <meta
          name="description"
          content="Send print artwork that did not pass and get it back press-ready for a flat $49, with a plain-English note on what was wrong."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        {/* overflow-x: clip rather than hidden. Both clip the plates, but
            `hidden` creates a scroll container — a box that is scrollable in
            principle even though no scrollbar shows — and iOS Safari will let
            a finger pan one of those. `clip` clips without creating one, so
            there is nothing to drag. `overflow: hidden` stays first as the
            fallback for Safari before 16, which ignores `clip`. */}
        <section className="py-24 bg-background" style={{ overflow: 'hidden', overflowX: 'clip' }}>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-8 max-w-3xl">
              {/* The three colour plates are positioned out of flow on
                  purpose. As grid items they counted toward the h1's scroll
                  width, and sliding one 22px right made the heading wider
                  than the screen for the 1.4s of the animation. The section
                  clips it so the page never scrolled, but on iOS a clipped
                  box that is wider than itself can still be panned by touch,
                  so the hero slid sideways under your finger. Absolute
                  plates cannot affect layout, at any width. */}
              <h1
                className="relative text-foreground"
                style={{ paddingInline: travel, marginInline: -travel, overflowX: 'clip' }}
              >
                <motion.span {...plate('x', -1, -11)} className="absolute text-ink-c mix-blend-multiply pointer-events-none" aria-hidden="true"
                  style={{ top: 0, bottom: 0, left: travel, right: travel }}>
                  Your file didn&apos;t pass. Let&apos;s fix it.
                </motion.span>
                <motion.span {...plate('x', 0.9, 6)} className="absolute text-ink-m mix-blend-multiply pointer-events-none" aria-hidden="true"
                  style={{ top: 0, bottom: 0, left: travel, right: travel }}>
                  Your file didn&apos;t pass. Let&apos;s fix it.
                </motion.span>
                <motion.span {...plate('y', 0.8, 12)} className="absolute text-ink-y mix-blend-multiply pointer-events-none" aria-hidden="true"
                  style={{ top: 0, bottom: 0, left: travel, right: travel }}>
                  Your file didn&apos;t pass. Let&apos;s fix it.
                </motion.span>
                <motion.span
                  initial={reduceMotion ? {} : { opacity: 0 }}
                  animate={reduceMotion ? {} : { opacity: 1 }}
                  transition={{ duration: 1.4, ease: 'easeOut' }}
                  className="relative block"
                >
                  Your file didn&apos;t pass. Let&apos;s fix it.
                </motion.span>
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed">
                Send it over. A working print designer will get it print-ready, with a plain-English note on what was wrong.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {/* Scrolls by script rather than href="#send". A plain hash
                    link breaks under HashRouter, which preview builds use:
                    the hash becomes #send, the router reads that as a route
                    called /send, matches nothing and renders a blank page.
                    scrollIntoView behaves the same under both routers and
                    leaves the URL alone. */}
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 font-bold text-lg hover:bg-foreground/85 active:scale-95 transition-all duration-200"
                >
                  Send my file
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>
                <p className="text-muted-foreground">
                  Flat <strong className="text-foreground">$49</strong>, usually back within <strong className="text-foreground">48 hours</strong>, and you see the price before anything starts.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className={`flex flex-col gap-3 border-t-4 pt-5 ${['border-ink-c', 'border-ink-m', 'border-ink-y'][index]}`}
                >
                  <span className="text-5xl font-black tabular-nums">{step.number}</span>
                  <h2 className="text-xl font-bold">{step.title}</h2>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {trust.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4 border-2 border-foreground p-6">
                    <Icon className="w-6 h-6 shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <h2 className="text-lg font-bold mb-1">{item.title}</h2>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-muted-foreground max-w-3xl">
              Artwork that cannot be fixed by adjusting — a low-resolution logo, say — needs redrawing, which is
              design work rather than a fix. That starts at $75 and I will tell you before I start, not after.
            </p>
          </div>
        </section>

        {/* Proof before the ask. This section was on the homepage only, but
            most visitors arrive here straight from a failed check on Will It
            Print? and never see the homepage -- so the one page that asks for
            $49 was the one page with nothing to show for it. It sits above
            the form deliberately: see the work, then decide. */}
        <FixExamples />

        <section id="send" className="py-24 bg-muted scroll-mt-24">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="mb-3">Send my file</h2>
            <p className="text-muted-foreground mb-10">
              The more you tell me, the better the quote. If you are unsure of anything, leave it blank and say so in the notes.
            </p>

            {status === 'sent' ? (
              <div className="border-2 border-foreground bg-background p-8 flex flex-col gap-3" role="status">
                <Check className="w-8 h-8" aria-hidden="true" />
                <h3 className="text-xl font-bold">
                  {FORM_ENDPOINT ? 'Got it.' : 'Your email is ready to send.'}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {FORM_ENDPOINT
                    ? `I will look at your file and email you back with the price. If you have not heard from me, check your spam folder, then email ${CONTACT_EMAIL} directly.`
                    : `Your mail app should have opened with the details filled in. Attach your file and send it. If nothing opened, email ${CONTACT_EMAIL} directly.`}
                </p>
              </div>
            ) : (
              <>
              {/* Say plainly what came across from the check, and that the
                  artwork did not. Will It Print? never uploads the file, so
                  someone who assumed it travelled with them would otherwise
                  send a job with nothing attached. */}
              {carried && (
                <div className="border-2 border-foreground bg-background p-4 mb-6 flex flex-col gap-2">
                  <p className="text-sm font-bold uppercase tracking-widest">
                    Filled in from your print check
                  </p>
                  <p className="text-muted-foreground">
                    Change anything that looks wrong. Your artwork stays on your
                    computer — Will It Print? never uploads it — so still send me
                    a link to the file, or email it over after.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate={false}>
                {/* Honeypot. Clipped to a 1px box rather than pushed off to a
                    negative offset: the page has already had one sideways-drag
                    bug from an element sitting outside the viewport, and this
                    cannot cause another. aria-hidden and tabIndex keep it away
                    from screen readers and keyboard tabbing. */}
                <input
                  type="text"
                  name="_gotcha"
                  value={trap}
                  onChange={(event) => setTrap(event.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{
                    position: 'absolute', width: 1, height: 1,
                    padding: 0, border: 0, overflow: 'hidden', clipPath: 'inset(50%)'
                  }}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <label className={label} htmlFor="name">
                    Your name
                    <input id="name" className={field} value={form.name} onChange={update('name')} required autoComplete="name" />
                  </label>
                  <label className={label} htmlFor="email">
                    Email
                    <input id="email" type="email" className={field} value={form.email} onChange={update('email')} required autoComplete="email" />
                  </label>
                </div>

                <label className={label} htmlFor="fileLink">
                  Link to your file{optional}
                  <input
                    id="fileLink"
                    className={field}
                    value={form.fileLink}
                    onChange={update('fileLink')}
                    placeholder="Google Drive, Dropbox or WeTransfer"
                  />
                  <span className="font-normal normal-case tracking-normal text-sm text-muted-foreground">
                    No link? Leave it blank and email the file to {CONTACT_EMAIL} after you send this.
                  </span>
                </label>

                <label className={label} htmlFor="printing">
                  What are you printing?
                  <input id="printing" className={field} value={form.printing} onChange={update('printing')} required placeholder="Flyers, business cards, a poster" />
                </label>

                <label className={label} htmlFor="size">
                  Finished size
                  <select
                    id="size"
                    className={field}
                    value={form.size}
                    onChange={update('size')}
                    required
                  >
                    <option value="" disabled>Choose a size</option>
                    {SIZE_GROUPS.map((group) => (
                      <optgroup key={group.label} label={group.label}>
                        {group.sizes.map((s) => <option key={s} value={s}>{s}</option>)}
                      </optgroup>
                    ))}
                    <option value={CUSTOM_SIZE}>{CUSTOM_SIZE}</option>
                  </select>
                </label>

                {form.size === CUSTOM_SIZE && (
                  <label className={label} htmlFor="sizeCustom">
                    What size is it?
                    <input
                      id="sizeCustom"
                      className={field}
                      value={form.sizeCustom}
                      onChange={update('sizeCustom')}
                      required
                      placeholder="Width x height, and inches or mm"
                    />
                  </label>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <label className={label} htmlFor="printer">
                    Who is printing it?{optional}
                    <input id="printer" className={field} value={form.printer} onChange={update('printer')} placeholder="Printer name, or their spec sheet" />
                  </label>
                  <label className={label} htmlFor="deadline">
                    Deadline{optional}
                    <input id="deadline" type="date" className={field} value={form.deadline} onChange={update('deadline')} />
                  </label>
                </div>

                <label className={label} htmlFor="notes">
                  Anything else{optional}
                  <textarea id="notes" rows={4} className={field} value={form.notes} onChange={update('notes')} placeholder="What the print check flagged, what your printer told you, anything you are unsure about" />
                </label>

                <div className="border-2 border-foreground bg-background p-5 flex flex-col gap-4">
                  <ul className="flex flex-col gap-1.5 m-0 p-0 list-none text-sm text-muted-foreground leading-relaxed">
                    <li>You pay nothing until you have seen the price and approved it.</li>
                    <li>If I cannot make it print-ready for your specs, you do not pay at all.</li>
                    <li>Tell me within 7 days if something is wrong, and your file is deleted after 30.</li>
                  </ul>
                  <label htmlFor="agree" className="flex items-start gap-3 cursor-pointer">
                    <input
                      id="agree"
                      type="checkbox"
                      checked={agreed}
                      onChange={(event) => setAgreed(event.target.checked)}
                      required
                      className="mt-1 w-5 h-5 shrink-0 accent-black"
                    />
                    <span className="text-sm leading-relaxed">
                      I have read and agree to the{' '}
                      <Link to="/terms" className="font-semibold text-foreground underline decoration-2 underline-offset-4">
                        Terms of Use
                      </Link>
                      , including the refund and problem-reporting policy.
                    </span>
                  </label>
                </div>

                {/* A failure here must not cost the customer what they typed.
                    The send can fail for reasons neither of us controls: an
                    ad blocker or privacy extension blocking the form host,
                    an office network doing the same, or Formspree being
                    down. The button hands the whole filled-in form to their
                    mail app so the job still reaches Jude. */}
                {status === 'error' && (
                  <div role="alert" className="border-2 border-ink-m p-4 flex flex-col gap-3">
                    <p className="text-foreground">
                      That did not send — something between your browser and the form blocked it.
                      Nothing you typed is lost.
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={emailInstead}
                        className="inline-flex items-center gap-2 bg-foreground text-background px-5 py-3 font-bold hover:bg-foreground/85 active:scale-95 transition-all duration-200"
                      >
                        Send it as an email instead
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <span className="text-sm text-muted-foreground">
                        Opens your mail app with everything above filled in.
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Or write to {CONTACT_EMAIL} directly. Trying again is worth a shot too.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!agreed || status === 'sending'}
                  className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 py-4 font-bold text-lg hover:bg-foreground/85 active:scale-95 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100"
                >
                  {status === 'sending' ? 'Sending…' : 'Send my file'}
                  {status !== 'sending' && <ArrowRight className="w-5 h-5" aria-hidden="true" />}
                </button>
              </form>
              </>
            )}
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default FixMyFilePage;
