import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { products, formatPrice } from '../data/products';
import { useStore } from '../store/useStore';

export function SearchOverlay() {
  const open = useStore((state) => state.searchOpen);
  const setOpen = useStore((state) => state.setSearchOpen);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 120);
  }, [open]);

  const close = () => { setQuery(''); setOpen(false); };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { setQuery(''); setOpen(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter((product) =>
      `${product.name} ${product.category} ${product.collection}`.toLowerCase().includes(q),
    ).slice(0, 6);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-deep/50 backdrop-blur-sm"
          onClick={close}
        >
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ type: 'spring', damping: 26, stiffness: 260 }}
            className="bg-cream px-5 pt-6 pb-10 max-h-[86vh] overflow-y-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="container-shell">
              <div className="flex items-center gap-4 border-b border-forest/25 pb-4">
                <Search size={22} className="text-forest shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search millet mixes, noodles, combos..."
                  className="w-full bg-transparent font-display text-2xl md:text-4xl outline-none placeholder:text-forest/30"
                  aria-label="Search products"
                />
                <button onClick={close} className="p-2 rounded-full hover:bg-forest/5" aria-label="Close search"><X size={22} /></button>
              </div>
              <div className="mt-6">
                <p className="text-[11px] uppercase tracking-[0.18em] text-olive mb-4">{query ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'Popular right now'}</p>
                {results.length === 0 ? (
                  <p className="font-display text-2xl text-ink/60">Nothing matched “{query}”. Try “dosa” or “millet”.</p>
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {results.map((product) => (
                      <Link key={product.id} to={`/product/${product.slug}`} onClick={() => setOpen(false)} className="flex items-center gap-4 bg-white border border-[var(--line)] rounded-xl p-3 hover:border-olive transition-colors">
                        <img src={product.images[0].src} alt="" className="w-14 h-14 object-contain" loading="lazy" />
                        <span className="min-w-0">
                          <span className="block font-display text-lg leading-tight truncate">{product.shortName}</span>
                          <span className="text-[12px] text-ink/55">{formatPrice(product.price)} · {product.weight}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
