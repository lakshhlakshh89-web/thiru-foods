import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Heart, Plus, X } from 'lucide-react';
import { type Product, formatPrice, discountPercent } from '../data/products';
import { useStore } from '../store/useStore';

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const [quickView, setQuickView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const addToCart = useStore((state) => state.addToCart);
  const wishlist = useStore((state) => state.wishlist);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const saved = wishlist.includes(product.id);
  const discount = discountPercent(product);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, delay: Math.min(index * 0.06, 0.3) }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative bg-white border border-[var(--line)] rounded-2xl overflow-hidden flex flex-col h-full transition-shadow duration-500 hover:shadow-[0_20px_60px_rgba(17,47,34,0.10)]"
      >
        <div className="relative aspect-[4/4.2] overflow-hidden bg-[#f6f4ec]">
          {discount > 0 && <span className="badge-discount">{discount}% off</span>}
          <button
            onClick={() => toggleWishlist(product.id)}
            className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full grid place-items-center bg-white/90 transition-all ${saved ? 'text-saffron' : 'text-forest/60 hover:text-saffron'}`}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          >
            <Heart size={17} fill={saved ? 'currentColor' : 'none'} />
          </button>
          <Link to={`/product/${product.slug}`} className="absolute inset-0" aria-label={`View ${product.name}`}>
            <img
              src={product.images[0].src}
              alt={`${product.name} — ${product.images[0].label}`}
              loading={index < 4 ? 'eager' : 'lazy'}
              className="w-full h-full object-contain p-6 transition-transform duration-700 ease-out group-hover:scale-[1.09]"
            />
          </Link>
          <div className="absolute inset-x-0 bottom-0 p-3 flex gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out">
            <button onClick={() => setQuickView(true)} className="flex-1 h-10 bg-white/95 backdrop-blur rounded-full text-[12px] font-semibold flex items-center justify-center gap-2 hover:bg-forest hover:text-cream transition-colors">
              <Eye size={14} /> Quick View
            </button>
          </div>
        </div>

        <div className="p-4 md:p-5 flex flex-col flex-1">
          <p className="text-[10px] uppercase tracking-[0.14em] text-olive mb-1.5">{product.category}</p>
          <Link to={`/product/${product.slug}`} className="font-display text-[22px] leading-[1.1] text-deep hover:text-forest line-clamp-2 min-h-[48px]">{product.shortName}</Link>
          <p className="text-[11px] text-ink/50 mt-1">{product.weight}</p>
          <div className="flex items-end justify-between mt-auto pt-4">
            <div>
              <span className="font-semibold text-[17px]">{formatPrice(product.price)}</span>
              {product.compareAtPrice && <span className="price-strike text-[12px] ml-2">{formatPrice(product.compareAtPrice)}</span>}
            </div>
            <button
              onClick={() => addToCart(product.id)}
              className="w-10 h-10 rounded-full bg-forest text-cream grid place-items-center hover:bg-saffron hover:text-deep transition-colors"
              aria-label={`Add ${product.name} to cart`}
            >
              <Plus size={18} />
            </button>
          </div>
        </div>
      </motion.article>

      <AnimatePresence>
        {quickView && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[65] bg-deep/60 backdrop-blur-sm grid place-items-center p-4"
            onClick={() => setQuickView(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ type: 'spring', damping: 26, stiffness: 240 }}
              onClick={(event) => event.stopPropagation()}
              className="bg-cream rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto grid md:grid-cols-2 shadow-2xl"
            >
              <div className="bg-[#f2efe4] p-6 md:p-10 grid place-items-center">
                <img src={hovered ? product.images[1]?.src ?? product.images[0].src : product.images[0].src} alt={product.name} className="max-h-[340px] object-contain w-full" />
              </div>
              <div className="p-6 md:p-9 relative">
                <button onClick={() => setQuickView(false)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-forest/5" aria-label="Close quick view"><X size={20} /></button>
                <p className="eyebrow">{product.category}</p>
                <h3 className="font-display text-3xl md:text-4xl mt-3 mb-3">{product.name}</h3>
                <p className="text-sm text-ink/65 leading-relaxed">{product.description}</p>
                <p className="text-[11px] text-ink/50 mt-3">{product.weight}</p>
                <div className="flex items-center gap-3 mt-6 mb-6">
                  <span className="font-display text-3xl">{formatPrice(product.price)}</span>
                  {product.compareAtPrice && <span className="price-strike text-sm">{formatPrice(product.compareAtPrice)}</span>}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => { addToCart(product.id); setQuickView(false); }} className="btn btn-dark flex-1">Add to Bag</button>
                  <Link to={`/product/${product.slug}`} onClick={() => setQuickView(false)} className="btn btn-outline">Full Details</Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
