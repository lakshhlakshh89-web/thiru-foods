import { useState } from 'react';
import { Mail, Phone, MapPin, Check } from 'lucide-react';
import { useSeo } from '../lib/seo';

export default function Contact() {
  useSeo('Contact Us — Thiru Foods', 'Get in touch with Thiru Foods in Chennai for product questions, orders and partnerships.');
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  return (
    <>
      <section className="bg-deep text-cream pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="container-shell">
          <p className="eyebrow eyebrow-light">Get in touch</p>
          <h1 className="display-lg text-cream mt-5">We would love to <em className="text-saffron">hear from you.</em></h1>
          <p className="text-cream/60 mt-5 max-w-xl text-sm">Questions about products, orders or partnerships? Reach the Thiru Foods team in Chennai.</p>
        </div>
      </section>

      <section className="container-shell py-12 md:py-20 grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
        <div>
          <h2 className="font-display text-4xl mb-8">Contact details</h2>
          <div className="space-y-7">
            <div className="flex gap-4"><span className="w-11 h-11 rounded-full bg-forest/6 grid place-items-center text-forest shrink-0"><Mail size={19} /></span><div><p className="field-label !mb-1">Email</p><a href="mailto:thirufoodsofficial@gmail.com" className="text-[13px] hover:text-forest break-all">thirufoodsofficial@gmail.com</a><p className="text-[11px] text-ink/45 mt-1">Also: admin@thirufoods.in</p></div></div>
            <div className="flex gap-4"><span className="w-11 h-11 rounded-full bg-forest/6 grid place-items-center text-forest shrink-0"><Phone size={19} /></span><div><p className="field-label !mb-1">Phone</p><a href="tel:+919842045026" className="text-[13px] hover:text-forest">+91 98420 45026</a></div></div>
            <div className="flex gap-4"><span className="w-11 h-11 rounded-full bg-forest/6 grid place-items-center text-forest shrink-0"><MapPin size={19} /></span><div><p className="field-label !mb-1">Address</p><p className="text-[13px] text-ink/70">No 194, Labour Colony 1st Street,<br />Guindy, Chennai, Tamil Nadu 600032</p></div></div>
          </div>
          <div className="mt-10">
            <p className="field-label">Follow along</p>
            <div className="flex gap-3 mt-3">
              {[
                { short: 'IG', href: 'https://www.instagram.com/thirufoods.in/', label: 'Instagram' },
                { short: 'FB', href: 'https://www.facebook.com/Thirufoods.in/', label: 'Facebook' },
                { short: 'YT', href: 'https://youtube.com/@millet-products', label: 'YouTube' },
                { short: 'IN', href: 'https://www.linkedin.com/in/thirufoods-in-33bb44209/', label: 'LinkedIn' },
              ].map(({ short, href, label }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="w-10 h-10 rounded-full border border-forest/20 grid place-items-center hover:bg-forest hover:text-cream transition-colors text-[10px] font-bold">{short}</a>)}
            </div>
          </div>
        </div>

        <div className="bg-white border border-[var(--line)] rounded-2xl p-6 md:p-10">
          {sent ? (
            <div className="h-full min-h-[380px] flex flex-col items-center justify-center text-center">
              <span className="w-16 h-16 rounded-full bg-olive/15 text-olive grid place-items-center mb-5"><Check size={28} /></span>
              <h2 className="display-md">Message noted</h2>
              <p className="text-[13px] text-ink/60 mt-3 max-w-sm">This form is not connected to a delivery service yet. Email us directly and the team will respond.</p>
              <a href="mailto:thirufoodsofficial@gmail.com" className="btn btn-dark mt-7">Email the team</a>
              <button onClick={() => setSent(false)} className="text-[11px] text-forest underline underline-offset-4 mt-5">Write another message</button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
              <h2 className="font-display text-4xl mb-2">Send a message</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <div><label className="field-label" htmlFor="c-name">Your name</label><input id="c-name" required className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
                <div><label className="field-label" htmlFor="c-email">Email address</label><input id="c-email" type="email" required className="input-field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
              </div>
              <div><label className="field-label" htmlFor="c-subject">Subject</label><input id="c-subject" required className="input-field" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} /></div>
              <div><label className="field-label" htmlFor="c-message">Message</label><textarea id="c-message" required rows={5} className="input-field resize-none" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
              <button className="btn btn-dark">Send message</button>
              <p className="text-[10px] text-ink/45">Client-side demo only — messages are not transmitted until a backend is configured.</p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
