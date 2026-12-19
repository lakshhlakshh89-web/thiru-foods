import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { products, formatPrice } from '../data/products';
import { cartCount, cartSubtotal, useStore } from '../store/useStore';
import { useSeo } from '../lib/seo';

export default function Cart() {
  useSeo('Shopping Cart — Thiru Foods', 'Review the items in your Thiru Foods shopping bag.');
  const cart = useStore((state) => state.cart);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const lines = cart.map((line) => ({ ...line, product: products.find((p) => p.id === line.id)! })).filter((line) => line.product);
  const subtotal = cartSubtotal(cart);

  return (
    <>
      <section className="bg-deep text-cream pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="container-shell">
          <p className="eyebrow eyebrow-light">Almost there</p>
          <h1 className="display-lg text-cream mt-5">Your <em className="text-saffron">bag</em></h1>
        </div>
      </section>
      <section className="container-shell py-10 md:py-16">
        {lines.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-24 h-24 rounded-full bg-forest/5 grid place-items-center mx-auto mb-6"><ShoppingBag size={34} className="text-forest/40" strokeWidth={1.4} /></div>
            <h2 className="display-md mb-3">Your bag is empty</h2>
            <p className="text-sm text-ink/60 mb-8">Explore the collection and add a few millet favourites.</p>
            <Link to="/shop" className="btn btn-dark">Explore Products <ArrowRight size={16} /></Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_360px] gap-10">
            <div className="border border-[var(--line)] rounded-2xl bg-white divide-y divide-[var(--line)]">
              {lines.map(({ id, quantity, product }) => (
                <div key={id} className="p-4 md:p-6 flex gap-4 md:gap-6">
                  <Link to={`/product/${product.slug}`} className="w-24 md:w-32 h-24 md:h-32 shrink-0 bg-[#f4f1e8] rounded-xl grid place-items-center p-3">
                    <img src={product.images[0].src} alt={product.name} className="w-full h-full object-contain" loading="lazy" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-3">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.12em] text-olive mb-1">{product.category}</p>
                        <Link to={`/product/${product.slug}`} className="font-display text-2xl md:text-3xl leading-tight hover:text-forest">{product.name}</Link>
                        <p className="text-[11px] text-ink/50 mt-1">{product.weight}</p>
                      </div>
                      <button onClick={() => removeFromCart(id)} className="text-ink/40 hover:text-red-700 self-start p-1" aria-label={`Remove ${product.name}`}><Trash2 size={18} /></button>
                    </div>
                    <div className="flex flex-wrap items-end justify-between gap-3 mt-5">
                      <div className="inline-flex items-center border border-[var(--line)] rounded-full">
                        <button onClick={() => updateQuantity(id, quantity - 1)} className="w-9 h-9 grid place-items-center rounded-full hover:bg-forest/5" aria-label="Decrease quantity"><Minus size={14} /></button>
                        <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                        <button onClick={() => updateQuantity(id, quantity + 1)} className="w-9 h-9 grid place-items-center rounded-full hover:bg-forest/5" aria-label="Increase quantity"><Plus size={14} /></button>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-lg">{formatPrice(product.price * quantity)}</p>
                        <p className="text-[11px] text-ink/45">{formatPrice(product.price)} each</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:sticky lg:top-28 self-start bg-white border border-[var(--line)] rounded-2xl p-6 md:p-7">
              <h2 className="font-display text-3xl mb-6">Order summary</h2>
              <div className="space-y-3 text-[13px] text-ink/65">
                <div className="flex justify-between"><span>Items ({cartCount(cart)})</span><span>{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span className="text-olive">Calculated at checkout</span></div>
                <div className="flex justify-between"><span>Discount</span><span className="text-olive">Applied in item prices</span></div>
              </div>
              <div className="flex justify-between items-center border-t border-[var(--line)] mt-6 pt-5">
                <span className="font-semibold">Subtotal</span>
                <span className="font-display text-3xl text-deep">{formatPrice(subtotal)}</span>
              </div>
              <Link to="/checkout" className="btn btn-dark w-full mt-7">Proceed to Checkout <ArrowRight size={16} /></Link>
              <Link to="/shop" className="block text-center text-[12px] text-forest mt-5 underline underline-offset-4">Continue shopping</Link>
              <p className="flex items-center gap-2 text-[10px] text-ink/45 mt-7"><ShieldCheck size={14} className="text-olive" /> Payments are handled by a gateway to be configured with business credentials.</p>
            </aside>
          </div>
        )}
      </section>
    </>
  );
}
