import { Link } from 'react-router-dom';
import { Heart, ArrowRight, Trash2 } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../store/useStore';
import { useSeo } from '../lib/seo';

export default function Wishlist() {
  useSeo('My Wishlist — Thiru Foods', 'The millet products you saved for later.');
  const wishlist = useStore((state) => state.wishlist);
  const clearWishlist = useStore((state) => {
    const toggle = state.toggleWishlist;
    return () => wishlist.forEach((id) => toggle(id));
  });
  const saved = products.filter((product) => wishlist.includes(product.id));

  return (
    <>
      <section className="bg-deep text-cream pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="container-shell">
          <p className="eyebrow eyebrow-light">Saved for later</p>
          <h1 className="display-lg text-cream mt-5">My <em className="text-saffron">wishlist</em></h1>
        </div>
      </section>
      <section className="container-shell py-12 md:py-20">
        {saved.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-24 h-24 rounded-full bg-forest/5 grid place-items-center mx-auto mb-6"><Heart size={32} className="text-forest/40" strokeWidth={1.4} /></div>
            <h2 className="display-md mb-3">Nothing saved yet</h2>
            <p className="text-sm text-ink/60 mb-8">Tap the heart on any product to keep it here for later.</p>
            <Link to="/shop" className="btn btn-dark">Explore Products <ArrowRight size={16} /></Link>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-8">
              <p className="text-[13px] text-ink/60">{saved.length} saved product{saved.length === 1 ? '' : 's'}</p>
              <button onClick={clearWishlist} className="inline-flex items-center gap-2 text-[12px] text-ink/55 hover:text-red-700"><Trash2 size={14} /> Clear wishlist</button>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5">
              {saved.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
            </div>
          </>
        )}
      </section>
    </>
  );
}
