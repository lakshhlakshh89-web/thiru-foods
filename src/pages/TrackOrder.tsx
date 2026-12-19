import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Info, Check, Circle } from 'lucide-react';
import { useSeo } from '../lib/seo';

const stages = ['Order placed', 'Packed', 'Shipped', 'Out for delivery', 'Delivered'];

export default function TrackOrder() {
  useSeo('Track Order — Thiru Foods', 'Check the status of your Thiru Foods order.');
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  return (
    <>
      <section className="bg-deep text-cream pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="container-shell">
          <p className="eyebrow eyebrow-light">Order status</p>
          <h1 className="display-lg text-cream mt-5">Track your <em className="text-saffron">order</em></h1>
          <p className="text-cream/60 mt-5 max-w-xl text-sm">Enter the order number and email used at checkout to see the latest status.</p>
        </div>
      </section>
      <section className="container-shell py-12 md:py-20 max-w-3xl">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!orderId.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Enter a valid order number and email address.'); return; }
            setError(''); setSubmitted(true);
          }}
          className="bg-white border border-[var(--line)] rounded-2xl p-6 md:p-9"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div><label className="field-label" htmlFor="orderId">Order number</label><input id="orderId" className="input-field" value={orderId} onChange={(e) => { setOrderId(e.target.value); setSubmitted(false); }} placeholder="e.g. TF-12345" required /></div>
            <div><label className="field-label" htmlFor="trackEmail">Email address</label><input id="trackEmail" type="email" className="input-field" value={email} onChange={(e) => { setEmail(e.target.value); setSubmitted(false); }} placeholder="you@example.com" required /></div>
          </div>
          {error && <p className="text-[12px] text-red-700 mt-3">{error}</p>}
          <button className="btn btn-dark mt-6"><Search size={16} /> Find order</button>
        </form>

        {submitted && (
          <div className="mt-8">
            <div className="flex gap-4 bg-olive/10 border border-olive/30 rounded-2xl p-5">
              <Info size={20} className="shrink-0 text-olive mt-0.5" />
              <div>
                <p className="font-semibold">Live tracking needs an order backend.</p>
                <p className="text-[13px] text-ink/65 mt-1">No confirmed order has been placed through this storefront. Connect the order and logistics services to display real tracking data. The layout below shows how status will appear.</p>
              </div>
            </div>
            <div className="mt-8 border border-[var(--line)] rounded-2xl bg-white p-6 md:p-8">
              <div className="flex items-center justify-between gap-4 mb-8">
                <div><p className="field-label !mb-1">Order</p><p className="font-display text-2xl">{orderId}</p></div>
                <span className="text-[11px] bg-saffron/20 text-deep px-3 py-1.5 rounded-full font-semibold">Awaiting backend</span>
              </div>
              <ol className="relative">
                {stages.map((stage, index) => (
                  <li key={stage} className="flex gap-4 pb-8 last:pb-0 relative">
                    {index < stages.length - 1 && <span className="absolute left-[13px] top-7 bottom-0 w-px bg-[var(--line)]" />}
                    <span className={`w-7 h-7 rounded-full grid place-items-center shrink-0 z-10 ${index === 0 ? 'bg-forest text-cream' : 'bg-cream text-ink/35 border border-[var(--line)]'}`}>
                      {index === 0 ? <Check size={13} /> : <Circle size={9} />}
                    </span>
                    <div><p className={`text-[13px] font-semibold ${index === 0 ? 'text-forest' : 'text-ink/45'}`}>{stage}</p><p className="text-[11px] text-ink/40 mt-1">{index === 0 ? 'Preview only — no live order data' : 'Status unavailable'}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        <div className="mt-10 text-center">
          <Link to="/shop" className="text-[12px] text-forest underline underline-offset-4">Continue shopping</Link>
        </div>
      </section>
    </>
  );
}
