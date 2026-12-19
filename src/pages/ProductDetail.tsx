import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Heart, Minus, Plus, Check, ZoomIn, Truck, Leaf, BookOpen, ShieldCheck, ChevronRight } from 'lucide-react';
import { getProduct, products, formatPrice, discountPercent } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useSeo, useProductStructuredData } from '../lib/seo';
import { useStore } from '../store/useStore';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProduct(slug ?? '');
  const [active, setActive] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState('50% 50%');
  const [tab, setTab] = useState<'description' | 'ingredients' | 'nutrition' | 'preparation'>('description');
  const addToCart = useStore((state) => state.addToCart);
  const wishlist = useStore((state) => state.wishlist);
  const toggleWishlist = useStore((state) => state.toggleWishlist);

  useSeo(product ? `${product.name} — Thiru Foods` : 'Product — Thiru Foods', product?.description ?? 'Explore Thiru Foods millet products.');
  useProductStructuredData(product);

  if (!product) {
    return (
      <div className="container-shell py-32 text-center">
        <h1 className="display-md">Product not found</h1>
        <Link to="/shop" className="btn btn-dark mt-8">Back to shop</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.id !== product.id && (p.category === product.category || p.collection === product.collection)).slice(0, 4);
  const saved = wishlist.includes(product.id);
  const discount = discountPercent(product);

  const onZoomMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setZoomOrigin(`${((event.clientX - rect.left) / rect.width) * 100}% ${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <>
      <div className="container-shell pt-6 md:pt-8">
        <nav className="flex items-center gap-2 text-[11px] text-ink/50 overflow-x-auto no-scrollbar py-2" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-forest">Home</Link><ChevronRight size={12} />
          <Link to="/shop" className="hover:text-forest">Shop</Link><ChevronRight size={12} />
          <Link to={`/categories/${product.category.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')}`} className="hover:text-forest whitespace-nowrap">{product.category}</Link><ChevronRight size={12} />
          <span className="text-forest whitespace-nowrap">{product.shortName}</span>
        </nav>
      </div>

      <section className="container-shell py-8 md:py-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <div className="flex gap-4">
              <div className="hidden sm:flex flex-col gap-3 w-20 shrink-0">
                {product.images.map((image, index) => (
                  <button
                    key={image.src + index}
                    onClick={() => setActive(index)}
                    className={`aspect-square rounded-xl border bg-white p-1.5 overflow-hidden transition-all ${active === index ? 'border-forest ring-1 ring-forest' : 'border-[var(--line)] hover:border-olive'}`}
                    aria-label={`View ${image.label}`}
                  >
                    <img src={image.src} alt="" className="w-full h-full object-contain" loading="lazy" />
                  </button>
                ))}
              </div>
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="relative flex-1 aspect-square bg-[#f2efe6] rounded-[24px] overflow-hidden cursor-zoom-in"
                onMouseEnter={() => setZoom(true)}
                onMouseLeave={() => setZoom(false)}
                onMouseMove={onZoomMove}
              >
                {discount > 0 && <span className="badge-discount !top-5 !left-5 !text-[11px]">{discount}% off</span>}
                <img
                  src={product.images[active].src}
                  alt={`${product.name} — ${product.images[active].label}`}
                  className="w-full h-full object-contain p-8 md:p-12 transition-transform duration-200"
                  style={{ transform: zoom ? 'scale(2)' : 'scale(1)', transformOrigin: zoomOrigin }}
                />
                <span className="absolute bottom-4 right-4 flex items-center gap-1.5 text-[10px] tracking-[0.1em] uppercase text-ink/45 bg-white/80 px-2.5 py-1.5 rounded-full"><ZoomIn size={12} /> Hover to zoom</span>
              </motion.div>
            </div>
            <div className="sm:hidden flex gap-2 mt-3 overflow-x-auto no-scrollbar">
              {product.images.map((image, index) => (
                <button key={image.src + index} onClick={() => setActive(index)} className={`w-16 h-16 shrink-0 rounded-lg border bg-white p-1 ${active === index ? 'border-forest' : 'border-[var(--line)]'}`} aria-label={`View ${image.label}`}>
                  <img src={image.src} alt="" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow">{product.category} · {product.collection}</p>
            <h1 className="display-md mt-4 mb-4">{product.name}</h1>
            <p className="text-[13px] text-ink/50 mb-5">Net weight: {product.weight}</p>
            <div className="flex items-baseline gap-3 pb-6 border-b border-[var(--line)]">
              <span className="font-display text-4xl text-deep">{formatPrice(product.price)}</span>
              {product.compareAtPrice && <span className="price-strike text-base">{formatPrice(product.compareAtPrice)}</span>}
              {discount > 0 && <span className="text-[11px] font-semibold text-olive bg-olive/10 px-2 py-1 rounded-full">You save {discount}%</span>}
            </div>

            <p className="text-[14px] text-ink/70 leading-relaxed mt-6">{product.longDescription}</p>

            <div className="mt-8 space-y-4">
              <div>
                <p className="field-label">Pack size</p>
                <div className="inline-flex items-center gap-2 border border-forest/30 rounded-full px-4 py-2.5 bg-white">
                  <span className="w-2 h-2 rounded-full bg-olive" />
                  <span className="text-sm font-medium">{product.weight}</span>
                </div>
              </div>
              <div>
                <p className="field-label">Quantity</p>
                <div className="inline-flex items-center border border-[var(--line)] rounded-full bg-white">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-11 h-11 grid place-items-center rounded-full hover:bg-forest/5" aria-label="Decrease quantity"><Minus size={16} /></button>
                  <span className="w-10 text-center font-semibold">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="w-11 h-11 grid place-items-center rounded-full hover:bg-forest/5" aria-label="Increase quantity"><Plus size={16} /></button>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button onClick={() => addToCart(product.id, quantity)} className="btn btn-dark flex-1 !py-4">Add to Bag · {formatPrice(product.price * quantity)}</button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`w-[54px] h-[54px] rounded-full border grid place-items-center transition-colors ${saved ? 'border-saffron bg-saffron/15 text-saffron' : 'border-forest/25 hover:border-forest'}`}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                <Heart size={20} fill={saved ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-[var(--line)]">
              {[
                { icon: Truck, text: 'Pan India delivery' },
                { icon: Leaf, text: 'Natural ingredients' },
                { icon: ShieldCheck, text: 'Pack-verified info' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center text-center gap-2">
                  <Icon size={19} className="text-olive" strokeWidth={1.6} />
                  <span className="text-[10px] text-ink/60 leading-tight">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell pb-20 md:pb-28">
        <div className="border-b border-[var(--line)] flex gap-6 overflow-x-auto no-scrollbar">
          {([
            ['description', 'Description'], ['ingredients', 'Ingredients'], ['nutrition', 'Nutrition'], ['preparation', 'Preparation'],
          ] as const).map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)} className={`pb-4 text-[13px] font-semibold whitespace-nowrap border-b-2 transition-colors ${tab === key ? 'border-saffron text-forest' : 'border-transparent text-ink/50 hover:text-forest'}`}>{label}</button>
          ))}
        </div>
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="py-8 max-w-3xl">
          {tab === 'description' && <div className="space-y-4 text-[14px] text-ink/70 leading-relaxed"><p>{product.longDescription}</p><p className="text-[12px] text-ink/45 flex items-start gap-2"><Check size={15} className="shrink-0 text-olive mt-0.5" /> Product information sourced from the official Thiru Foods listing. Always refer to the physical pack before use.</p></div>}
          {tab === 'ingredients' && <div className="text-[14px] text-ink/70 leading-relaxed"><p>{product.ingredients}</p><div className="mt-5 w-full max-w-md rounded-xl overflow-hidden border border-[var(--line)]"><img src={product.images.find((i) => i.label.toLowerCase().includes('ingredient'))?.src ?? product.images[0].src} alt="Ingredients panel on product packaging" className="w-full object-contain" /></div></div>}
          {tab === 'nutrition' && <div className="text-[14px] text-ink/70 leading-relaxed"><ul className="space-y-2">{product.nutrition.map((line) => <li key={line} className="flex gap-2"><Check size={15} className="shrink-0 text-olive mt-0.5" />{line}</li>)}</ul><div className="mt-5 w-full max-w-md rounded-xl overflow-hidden border border-[var(--line)]"><img src={product.images.find((i) => i.label.toLowerCase().includes('nutrition'))?.src ?? product.images[0].src} alt="Nutrition panel on product packaging" className="w-full object-contain" /></div></div>}
          {tab === 'preparation' && <div><p className="field-label mb-4 flex items-center gap-2"><BookOpen size={15} /> How to prepare</p><ol className="space-y-3">{product.preparation.map((step, index) => <li key={step} className="flex gap-4 text-[14px] text-ink/70"><span className="w-7 h-7 rounded-full bg-forest/8 text-forest grid place-items-center shrink-0 text-[11px] font-bold">{index + 1}</span>{step}</li>)}</ol></div>}
        </motion.div>
      </section>

      {related.length > 0 && (
        <section className="bg-white py-20 md:py-24">
          <div className="container-shell">
            <div className="flex items-center justify-between mb-10">
              <h2 className="display-md">You may also <em>like</em></h2>
              <Link to="/shop" className="btn btn-outline">View all <ArrowRight size={15} /></Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
              {related.map((item, index) => <ProductCard key={item.id} product={item} index={index} />)}
            </div>
          </div>
        </section>
      )}
      <div className="container-shell pb-10"><Link to="/shop" className="inline-flex items-center gap-2 text-[12px] text-ink/55 hover:text-forest"><ArrowLeft size={14} /> Back to all products</Link></div>
    </>
  );
}
