import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { products, formatPrice } from '../data/products';
import { cartCount, cartSubtotal, useStore } from '../store/useStore';

export function CartDrawer() {
  const open = useStore((state) => state.cartOpen);
  const cart = useStore((state) => state.cart);
  const setCartOpen = useStore((state) => state.setCartOpen);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const lines = cart.map((line) => ({ ...line, product: products.find((p) => p.id === line.id)! })).filter((line) => line.product);
  const subtotal = cartSubtotal(cart);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-deep/45 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 240 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[440px] z-50 bg-cream flex flex-col shadow-2xl"
            aria-label="Shopping bag"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--line)]">
              <div>
                <h2 className="font-display text-3xl">Your Bag</h2>
                <p className="text-[11px] text-ink/55 mt-1">{cartCount(cart)} item{cartCount(cart) === 1 ? '' : 's'}</p>
              </div>
              <button onClick={() => setCartOpen(false)} className="p-2 rounded-full hover:bg-forest/5" aria-label="Close bag"><X size={21} /></button>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              {lines.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-20 h-20 rounded-full bg-forest/5 grid place-items-center mb-5">
                    <ShoppingBag size={30} className="text-forest/45" strokeWidth={1.4} />
                  </div>
                  <p className="font-display text-2xl mb-2">Your bag is waiting</p>
                  <p className="text-sm text-ink/60 mb-7 max-w-[240px]">Discover millet favourites made for everyday meals.</p>
                  <button onClick={() => setCartOpen(false)} className="btn btn-dark"><Link to="/shop">Explore Products</Link></button>
                </div>
              ) : (
                <ul className="divide-y divide-[var(--line)]">
                  <AnimatePresence initial={false}>
                    {lines.map(({ id, quantity, product }) => (
                      <motion.li key={id} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="py-5 flex gap-4">
                        <Link to={`/product/${product.slug}`} onClick={() => setCartOpen(false)} className="w-20 h-20 shrink-0 bg-white rounded-xl overflow-hidden border border-[var(--line)]">
                          <img src={product.images[0].src} alt={product.name} className="w-full h-full object-contain p-1.5" loading="lazy" />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between gap-2">
                            <Link to={`/product/${product.slug}`} onClick={() => setCartOpen(false)} className="font-display text-xl leading-tight hover:text-forest">{product.shortName}</Link>
                            <button onClick={() => removeFromCart(id)} className="text-ink/40 hover:text-red-700 self-start" aria-label={`Remove ${product.name}`}><Trash2 size={16} /></button>
                          </div>
                          <p className="text-[11px] text-ink/50 mt-1">{product.weight}</p>
                          <div className="flex items-center justify-between mt-3">
                            <div className="inline-flex items-center border border-[var(--line)] rounded-full bg-white">
                              <button onClick={() => updateQuantity(id, quantity - 1)} className="w-8 h-8 grid place-items-center rounded-full hover:bg-forest/5" aria-label="Decrease quantity"><Minus size={13} /></button>
                              <span className="w-7 text-center text-sm font-semibold">{quantity}</span>
                              <button onClick={() => updateQuantity(id, quantity + 1)} className="w-8 h-8 grid place-items-center rounded-full hover:bg-forest/5" aria-label="Increase quantity"><Plus size={13} /></button>
                            </div>
                            <span className="font-semibold">{formatPrice(product.price * quantity)}</span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-[var(--line)] px-6 py-5 bg-white">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-ink/65">Subtotal</span>
                  <span className="font-display text-2xl">{formatPrice(subtotal)}</span>
                </div>
                <p className="text-[11px] text-ink/50 mb-4">Shipping calculated at checkout. Taxes included where applicable.</p>
                <button onClick={() => setCartOpen(false)} className="btn btn-dark w-full">
                  <Link to="/checkout" className="flex items-center gap-2 w-full justify-center">Proceed to Checkout <ArrowRight size={16} /></Link>
                </button>
                <button onClick={() => setCartOpen(false)} className="w-full text-center text-[12px] text-forest mt-4 underline underline-offset-4">Continue shopping</button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
