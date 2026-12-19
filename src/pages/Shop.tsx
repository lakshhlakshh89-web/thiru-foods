import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { categories, products, formatPrice } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useSeo, useCollectionStructuredData } from '../lib/seo';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name';

export default function Shop() {
  useSeo('Shop All Products — Thiru Foods', 'Browse the complete Thiru Foods catalogue of millet dosa mixes, health mixes, muesli, noodles, pasta and combos.');
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [category, setCategory] = useState(params.get('category') ?? 'all');
  const [price, setPrice] = useState(params.get('price') ?? 'all');
  const [sort, setSort] = useState<SortKey>('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];
    const q = query.trim().toLowerCase();
    if (q) list = list.filter((p) => `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q));
    if (category !== 'all') list = list.filter((p) => p.category === category);
    if (price === 'under200') list = list.filter((p) => p.price < 200);
    if (price === '200to500') list = list.filter((p) => p.price >= 200 && p.price <= 500);
    if (price === 'above500') list = list.filter((p) => p.price > 500);
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'featured') list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    return list;
  }, [query, category, price, sort]);

  useCollectionStructuredData(filtered);

  const sync = (key: string, value: string, setter: (value: string) => void) => {
    setter(value);
    const next = new URLSearchParams(params);
    if (value && value !== 'all') next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  };

  const clear = () => {
    setQuery(''); setCategory('all'); setPrice('all'); setParams({}, { replace: true });
  };

  return (
    <>
      <section className="bg-deep text-cream pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="container-shell">
          <p className="eyebrow eyebrow-light">The collection</p>
          <h1 className="display-lg text-cream mt-5">Shop all <em className="text-saffron">products</em></h1>
          <p className="text-cream/60 mt-5 max-w-xl text-sm leading-relaxed">Every millet mix, noodle, pasta and combo from Thiru Foods — gathered in one place.</p>
        </div>
      </section>

      <section className="container-shell py-10 md:py-16">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className={`lg:w-64 shrink-0 ${filtersOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="sticky top-28 space-y-8">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-2xl">Filters</h2>
                  <button onClick={clear} className="text-[11px] text-olive underline underline-offset-4">Clear all</button>
                </div>
              </div>
              <div>
                <p className="field-label">Search</p>
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
                  <input value={query} onChange={(e) => sync('q', e.target.value, setQuery)} placeholder="Search products" className="input-field !pl-9" />
                </div>
              </div>
              <div>
                <p className="field-label">Category</p>
                <div className="space-y-2.5">
                  {[{ slug: 'all', name: 'All products' }, ...categories].map((item) => (
                    <label key={item.slug} className="flex items-center gap-3 cursor-pointer text-[13px]">
                      <input type="radio" name="category" checked={category === item.slug} onChange={() => sync('category', item.slug, setCategory)} className="accent-forest w-4 h-4" />
                      <span className={category === item.slug ? 'font-semibold text-forest' : 'text-ink/70'}>{item.name}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <p className="field-label">Price</p>
                <div className="space-y-2.5">
                  {[
                    { value: 'all', label: 'Any price' },
                    { value: 'under200', label: `Under ${formatPrice(200)}` },
                    { value: '200to500', label: `${formatPrice(200)} – ${formatPrice(500)}` },
                    { value: 'above500', label: `Above ${formatPrice(500)}` },
                  ].map((item) => (
                    <label key={item.value} className="flex items-center gap-3 cursor-pointer text-[13px]">
                      <input type="radio" name="price" checked={price === item.value} onChange={() => sync('price', item.value, setPrice)} className="accent-forest w-4 h-4" />
                      <span className={price === item.value ? 'font-semibold text-forest' : 'text-ink/70'}>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
              <div className="flex items-center gap-3">
                <button onClick={() => setFiltersOpen(!filtersOpen)} className="lg:hidden btn btn-outline !min-h-[42px] !px-4 !text-[12px]">
                  <SlidersHorizontal size={15} /> Filters
                </button>
                <p className="text-[13px] text-ink/60">Showing <span className="font-semibold text-forest">{filtered.length}</span> product{filtered.length === 1 ? '' : 's'}</p>
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="sort" className="text-[12px] text-ink/60">Sort by</label>
                <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="input-field !w-auto !py-2 !text-[12px]">
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-24 border border-dashed border-forest/20 rounded-2xl">
                <X size={28} className="mx-auto text-ink/30 mb-4" />
                <h2 className="font-display text-3xl mb-2">No products found</h2>
                <p className="text-sm text-ink/60 mb-6">Try a different search term or clear your filters.</p>
                <button onClick={clear} className="btn btn-dark">Clear filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5">
                {filtered.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
