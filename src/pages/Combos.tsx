import { Link } from 'react-router-dom';
import { ArrowRight, PackageCheck } from 'lucide-react';
import { products, formatPrice, discountPercent } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useSeo, useCollectionStructuredData } from '../lib/seo';

export default function Combos() {
  const combos = products.filter((p) => p.category === 'Combo Products');
  useSeo('Combo Products — Thiru Foods', 'Shop Thiru Foods combos: Family Combo, Kids Favourite Combo, Dosa Mixes Combo, Nutri Mixes Combo and more.');
  useCollectionStructuredData(combos);
  return (
    <>
      <section className="bg-forest text-cream pt-20 pb-16 md:pt-28 md:pb-20 relative overflow-hidden">
        <div className="absolute -bottom-20 right-10 w-72 h-72 rounded-full border border-saffron/12" />
        <div className="container-shell relative">
          <p className="eyebrow eyebrow-light">Curated value</p>
          <h1 className="display-lg text-cream mt-5">Combo <em className="text-saffron">products</em></h1>
          <p className="text-cream/60 mt-5 max-w-xl text-sm leading-relaxed">Thoughtful bundles that bring several millet favourites together in one pack.</p>
        </div>
      </section>
      <section className="container-shell py-12 md:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {combos.map((combo, index) => <ProductCard key={combo.id} product={combo} index={index} />)}
        </div>
        <div className="mt-16 bg-[#f1ede1] rounded-[24px] p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <PackageCheck size={28} className="text-olive mb-5" strokeWidth={1.5} />
            <h2 className="display-md">Why choose a <em>combo?</em></h2>
          </div>
          <div className="space-y-3">
            {[
              'A range of millet products in a single pack',
              'Clear savings against the combined original prices',
              'Easy way to stock the pantry or gift wholesome food',
            ].map((item) => (
              <p key={item} className="flex items-start gap-3 text-[13px] text-ink/70"><span className="w-1.5 h-1.5 rounded-full bg-saffron mt-2 shrink-0" />{item}</p>
            ))}
            <Link to="/shop" className="inline-flex items-center gap-2 mt-4 text-[13px] font-semibold text-forest border-b border-forest/30 pb-1">Shop everything <ArrowRight size={15} /></Link>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          {combos.map((combo) => (
            <span key={combo.id} className="text-[11px] bg-white border border-[var(--line)] rounded-full px-3 py-1.5 text-ink/60">
              {combo.shortName} · {formatPrice(combo.price)} · Save {discountPercent(combo)}%
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
