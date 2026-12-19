import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, LockKeyhole, Info } from 'lucide-react';
import { products, formatPrice } from '../data/products';
import { cartSubtotal, useStore } from '../store/useStore';
import { useSeo } from '../lib/seo';

type Errors = Record<string, string>;

export default function Checkout() {
  useSeo('Checkout — Thiru Foods', 'Review your order and shipping details.');
  const cart = useStore((state) => state.cart);
  const lines = cart.map((line) => ({ ...line, product: products.find((p) => p.id === line.id)! })).filter((line) => line.product);
  const subtotal = cartSubtotal(cart);
  const [errors, setErrors] = useState<Errors>({});
  const [reviewed, setReviewed] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', address: '', city: '', state: 'Tamil Nadu', pincode: '',
    payment: 'upi', notes: '',
  });

  const update = (key: string, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: '' }));
  };

  const validate = () => {
    const next: Errors = {};
    if (!form.firstName.trim()) next.firstName = 'Enter your first name';
    if (!form.email.trim()) next.email = 'Enter your email address';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address';
    if (!/^[0-9]{10}$/.test(form.phone.replace(/\s/g, ''))) next.phone = 'Enter a valid 10-digit phone number';
    if (!form.address.trim()) next.address = 'Enter your street address';
    if (!form.city.trim()) next.city = 'Enter your city';
    if (!/^[0-9]{6}$/.test(form.pincode)) next.pincode = 'Enter a valid 6-digit pincode';
    if (lines.length === 0) next.cart = 'Your bag is empty';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (validate()) {
      setReviewed(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <section className="bg-deep text-cream pt-20 pb-14 md:pt-28 md:pb-16">
        <div className="container-shell">
          <Link to="/cart" className="inline-flex items-center gap-2 text-[12px] text-cream/60 hover:text-saffron mb-6"><ArrowLeft size={14} /> Back to bag</Link>
          <p className="eyebrow eyebrow-light">Secure checkout</p>
          <h1 className="display-lg text-cream mt-5">Checkout</h1>
        </div>
      </section>

      <section className="container-shell py-10 md:py-16">
        {reviewed && (
          <div className="mb-8 flex gap-4 bg-olive/10 border border-olive/30 text-deep rounded-2xl p-5">
            <Info size={20} className="shrink-0 mt-0.5 text-olive" />
            <div>
              <p className="font-semibold">Details checked — payment is not connected yet.</p>
              <p className="text-[13px] text-ink/65 mt-1">This storefront does not process payments or place confirmed orders. Connect a payment gateway, inventory service and order backend before enabling checkout.</p>
            </div>
          </div>
        )}

        <form onSubmit={onSubmit} noValidate className="grid lg:grid-cols-[1fr_380px] gap-10">
          <div className="space-y-9">
            <fieldset className="bg-white border border-[var(--line)] rounded-2xl p-6 md:p-8">
              <legend className="font-display text-3xl px-1">Contact details</legend>
              <div className="grid sm:grid-cols-2 gap-4 mt-4">
                <div><label className="field-label" htmlFor="firstName">First name *</label><input id="firstName" className="input-field" value={form.firstName} onChange={(e) => update('firstName', e.target.value)} autoComplete="given-name" />{errors.firstName && <p className="text-[11px] text-red-700 mt-1">{errors.firstName}</p>}</div>
                <div><label className="field-label" htmlFor="lastName">Last name</label><input id="lastName" className="input-field" value={form.lastName} onChange={(e) => update('lastName', e.target.value)} autoComplete="family-name" /></div>
                <div><label className="field-label" htmlFor="email">Email *</label><input id="email" type="email" className="input-field" value={form.email} onChange={(e) => update('email', e.target.value)} autoComplete="email" />{errors.email && <p className="text-[11px] text-red-700 mt-1">{errors.email}</p>}</div>
                <div><label className="field-label" htmlFor="phone">Phone *</label><input id="phone" inputMode="numeric" className="input-field" value={form.phone} onChange={(e) => update('phone', e.target.value)} autoComplete="tel" placeholder="10-digit mobile number" />{errors.phone && <p className="text-[11px] text-red-700 mt-1">{errors.phone}</p>}</div>
              </div>
            </fieldset>

            <fieldset className="bg-white border border-[var(--line)] rounded-2xl p-6 md:p-8">
              <legend className="font-display text-3xl px-1">Delivery address</legend>
              <div className="grid sm:grid-cols-2 gap-4 mt-4">
                <div className="sm:col-span-2"><label className="field-label" htmlFor="address">Street address *</label><input id="address" className="input-field" value={form.address} onChange={(e) => update('address', e.target.value)} autoComplete="street-address" />{errors.address && <p className="text-[11px] text-red-700 mt-1">{errors.address}</p>}</div>
                <div><label className="field-label" htmlFor="city">City *</label><input id="city" className="input-field" value={form.city} onChange={(e) => update('city', e.target.value)} autoComplete="address-level2" />{errors.city && <p className="text-[11px] text-red-700 mt-1">{errors.city}</p>}</div>
                <div><label className="field-label" htmlFor="state">State</label><input id="state" className="input-field" value={form.state} onChange={(e) => update('state', e.target.value)} autoComplete="address-level1" /></div>
                <div><label className="field-label" htmlFor="pincode">PIN code *</label><input id="pincode" inputMode="numeric" className="input-field" value={form.pincode} onChange={(e) => update('pincode', e.target.value)} autoComplete="postal-code" placeholder="6-digit PIN" />{errors.pincode && <p className="text-[11px] text-red-700 mt-1">{errors.pincode}</p>}</div>
              </div>
            </fieldset>

            <fieldset className="bg-white border border-[var(--line)] rounded-2xl p-6 md:p-8">
              <legend className="font-display text-3xl px-1">Payment method</legend>
              <p className="text-[12px] text-ink/55 mb-4 mt-2">Select a preferred method. No payment is collected on this site.</p>
              <div className="space-y-2">
                {[
                  { value: 'upi', label: 'UPI' },
                  { value: 'card', label: 'Credit / Debit card' },
                  { value: 'netbanking', label: 'Net banking' },
                  { value: 'cod', label: 'Cash on delivery' },
                ].map((option) => (
                  <label key={option.value} className={`flex items-center gap-3 border rounded-xl px-4 py-3 cursor-pointer text-[13px] transition-colors ${form.payment === option.value ? 'border-forest bg-forest/5' : 'border-[var(--line)] hover:border-olive'}`}>
                    <input type="radio" name="payment" value={option.value} checked={form.payment === option.value} onChange={(e) => update('payment', e.target.value)} className="accent-forest" />
                    {option.label}
                  </label>
                ))}
              </div>
              <div className="mt-5"><label className="field-label" htmlFor="notes">Order notes (optional)</label><textarea id="notes" rows={3} className="input-field resize-none" value={form.notes} onChange={(e) => update('notes', e.target.value)} placeholder="Anything we should know?" /></div>
            </fieldset>
          </div>

          <aside className="lg:sticky lg:top-28 self-start bg-white border border-[var(--line)] rounded-2xl p-6 md:p-7">
            <h2 className="font-display text-3xl mb-5">Order summary</h2>
            {errors.cart && <p className="text-[11px] text-red-700 mb-4">{errors.cart}</p>}
            {lines.length === 0 ? (
              <p className="text-[13px] text-ink/60">Your bag is empty. <Link to="/shop" className="underline text-forest">Add products</Link> to continue.</p>
            ) : (
              <>
                <ul className="space-y-4 max-h-64 overflow-y-auto pr-1">
                  {lines.map(({ id, quantity, product }) => (
                    <li key={id} className="flex gap-3 items-center">
                      <div className="w-14 h-14 bg-[#f4f1e8] rounded-lg p-1.5 shrink-0"><img src={product.images[0].src} alt="" className="w-full h-full object-contain" /></div>
                      <div className="min-w-0 flex-1"><p className="font-display text-lg leading-tight truncate">{product.shortName}</p><p className="text-[10px] text-ink/50">Qty {quantity} · {product.weight}</p></div>
                      <span className="text-[12px] font-semibold">{formatPrice(product.price * quantity)}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-[var(--line)] mt-6 pt-5 space-y-2 text-[13px]">
                  <div className="flex justify-between"><span className="text-ink/60">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                  <div className="flex justify-between"><span className="text-ink/60">Shipping</span><span className="text-olive">At checkout</span></div>
                </div>
                <div className="flex justify-between items-center border-t border-[var(--line)] mt-4 pt-4">
                  <span className="font-semibold">Total</span><span className="font-display text-3xl">{formatPrice(subtotal)}</span>
                </div>
                <button type="submit" className="btn btn-dark w-full mt-6">Review details <ArrowRight size={16} /></button>
                <p className="flex items-center gap-2 text-[10px] text-ink/45 mt-5"><LockKeyhole size={13} /> No payment is processed in this demo storefront.</p>
              </>
            )}
          </aside>
        </form>
      </section>
    </>
  );
}
