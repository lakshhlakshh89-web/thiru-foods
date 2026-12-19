import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowDown, Leaf, Sparkles, Wheat, CookingPot, HeartHandshake, ChevronRight, Minus, Plus } from 'lucide-react';

import { products, categories, collections, formatPrice } from '../data/products';
import kidsCategory from '../assets/brand/kids-category.webp';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { MagneticButton } from '../components/MagneticButton';
import { gsap, imageReveal, prefersReducedMotion, ScrollTrigger, staggerReveal } from '../lib/motion';
import { useSeo } from '../lib/seo';
import { useStore } from '../store/useStore';

const storyTexture = products.find((product) => product.id === 'beetroot-dosa-300')?.images[6].src ?? products[0].images[0].src;

const faqs = [
  {
    q: 'What makes Thiru Foods millet products different?',
    a: 'Our products are built around traditional millet food habits and made for quick, modern kitchens. Ingredient and nutrition declarations are printed on each original pack and shown in the product gallery.',
  },
  {
    q: 'Are the products gluten-free?',
    a: 'The brand states its millet range is gluten-free and free from added chemical preservatives. Please check the individual pack declaration for the exact product you are buying.',
  },
  {
    q: 'How quickly can I prepare a meal?',
    a: 'Most mixes are designed for quick preparation — add water or milk, cook for a few minutes and serve. Each product page includes preparation steps.',
  },
  {
    q: 'Do you deliver across India?',
    a: 'We ship pan India. Shipping is free on orders above ₹999. Delivery charges for smaller orders are confirmed at checkout.',
  },
  {
    q: 'Can I track my order?',
    a: 'Yes. Use the Track Order page with your order number and email to see the latest status once an order has been placed with the business.',
  },
];

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const collageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const heroPacks = ['pongal-300', 'bcm-300', 'kambu-dosa-300']
    .map((id) => products.find((product) => product.id === id)?.images[0].src)
    .filter((src): src is string => Boolean(src));

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      staggerReveal('.hero-line > span', { y: 80, stagger: 0.12 });
      staggerReveal('.hero-fade', { y: 24, stagger: 0.12 });
      staggerReveal('.hero-pack', { y: 70, stagger: 0.14 });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative bg-deep text-cream min-h-[calc(100svh-120px)] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_45%,rgba(233,174,71,0.14),transparent_42%)]" />
      <div className="absolute -bottom-32 -right-24 w-[480px] h-[480px] rounded-full border border-saffron/15" />
      <div className="absolute -bottom-16 -right-8 w-[330px] h-[330px] rounded-full border border-saffron/10" />
      <div className="absolute right-[-6%] top-[-10%] w-[520px] h-[520px] rounded-full bg-forest/60 blur-3xl" />

      <div className="container-shell relative z-10 py-16 md:py-24 grid lg:grid-cols-[1.05fr_0.95fr] items-center gap-12 xl:gap-16">
        <motion.div style={{ y: textY }} className="max-w-[620px]">
          <p className="hero-fade eyebrow eyebrow-light mb-7">Chennai · Tamil Nadu · Millet foods</p>
          <h1 className="hero-line display-xl font-display font-medium text-cream">
            {['Goodness', 'in Every'].map((line) => (
              <span key={line} className="block overflow-hidden">
                <span className="block">{line}</span>
              </span>
            ))}
            <span className="block overflow-hidden">
              <span className="block text-saffron italic">Grain.</span>
            </span>
          </h1>
          <p className="hero-fade mt-8 max-w-[520px] text-base md:text-lg text-cream/80 leading-relaxed font-light">
            Traditional millet foods, thoughtfully crafted for modern kitchens.
          </p>
          <div className="hero-fade mt-10 flex flex-wrap gap-4">
            <MagneticButton href="/shop" className="btn btn-primary !px-8 !py-4">
              Explore Products <ArrowRight size={17} />
            </MagneticButton>
            <MagneticButton href="/about" className="btn btn-light-outline !px-8 !py-4">
              Discover Our Story
            </MagneticButton>
          </div>
        </motion.div>

        <motion.div style={{ y: collageY }} className="hero-collage pointer-events-none relative hidden h-[470px] xl:h-[520px] lg:block">
          {heroPacks.map((src, index) => (
            <div
              key={src}
              className={`hero-pack absolute aspect-square overflow-hidden rounded-[24px] bg-white p-3.5 border border-cream/25 shadow-[0_35px_80px_rgba(0,0,0,0.38)] ${
                ['left-[0%] top-[10%] w-[52%] -rotate-6', 'right-[0%] top-[0%] w-[55%] rotate-6', 'left-[22%] bottom-[0%] w-[50%] rotate-2'][index]
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-contain" />
            </div>
          ))}
        </motion.div>
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/55">
        <span className="text-[9px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
}

function BrandIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const brandImage = products.find((product) => product.id === 'family-combo')?.images[0].src ?? products[0].images[0].src;
  useEffect(() => {
    const ctx = gsap.context(() => { imageReveal('.intro-image'); staggerReveal('.intro-reveal', { trigger: ref.current ?? undefined }); }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} className="py-20 md:py-32 container-shell">
      <div className="grid lg:grid-cols-[0.92fr_1.08fr] gap-10 lg:gap-16 items-center">
        <div className="intro-image relative overflow-hidden rounded-[26px] bg-white border border-forest/10 shadow-[0_24px_60px_rgba(17,47,34,0.09)] aspect-square w-full max-w-[560px] mx-auto lg:mx-0 p-5 md:p-7 grid place-items-center">
          <img
            src={brandImage}
            alt="Thiru Foods millet range for the entire family"
            className="w-full h-full object-contain object-center"
            loading="lazy"
          />
        </div>

        <div>
          <p className="intro-reveal eyebrow">The Thiru Foods way</p>
          <h2 className="intro-reveal display-lg mt-5 mb-7">Old wisdom,<br /><em className="text-olive">new rhythm.</em></h2>
          <p className="intro-reveal text-ink/70 leading-relaxed max-w-xl mb-5">
            Thiru Foods brings the goodness of millets to your modern kitchen with easy-to-cook, healthy and delicious products. From wholesome millet Pongal Mix to refreshing Millet Malt, our range is made with natural ingredients and crafted for the entire family.
          </p>
          <p className="intro-reveal text-ink/70 leading-relaxed max-w-xl mb-9">
            We make healthy eating simple with quick meal solutions, traditional millet recipes and nutritious options for every lifestyle.
          </p>
          <div className="intro-reveal grid grid-cols-3 gap-4 border-t border-[var(--line)] pt-8">
            {[
              { icon: Leaf, title: 'Millet first', text: 'Grains at the centre' },
              { icon: CookingPot, title: 'Easy to cook', text: 'Minutes, not hours' },
              { icon: HeartHandshake, title: 'For the family', text: 'Everyday nourishment' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon size={22} className="text-olive mb-3" strokeWidth={1.5} />
                <p className="font-semibold text-sm">{title}</p>
                <p className="text-[11px] text-ink/50 mt-1">{text}</p>
              </div>
            ))}
          </div>
          <MagneticButton href="/about" className="btn btn-outline mt-9">Read our story <ArrowRight size={16} /></MagneticButton>
        </div>
      </div>
    </section>
  );
}

function ProductShowcase() {
  const featured = products.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="bg-[#f1ede1] py-20 md:py-28 overflow-hidden">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="eyebrow">The pantry, reimagined</p>
            <h2 className="display-lg mt-4">A showcase of <em>great grains</em></h2>
          </div>
          <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-forest border-b border-forest/30 pb-1 hover:border-forest">View all products <ArrowRight size={16} /></Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5 items-stretch">
          {featured.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              className="min-w-0 flex"
            >
              <Link
                to={`/product/${product.slug}`}
                className="group flex flex-col w-full h-full bg-white rounded-2xl p-3.5 md:p-4 border border-forest/[0.08] shadow-[0_12px_34px_rgba(17,47,34,0.07)] transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(17,47,34,0.13)]"
              >
                <div className="w-full aspect-square bg-white rounded-xl overflow-hidden flex items-center justify-center">
                  <img
                    src={product.images[0].src}
                    alt={product.name}
                    className="w-full h-full object-contain object-center scale-[1.12] transition-transform duration-500 group-hover:scale-[1.2]"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col flex-1 justify-between pt-3 mt-2 border-t border-forest/[0.06] text-center">
                  <p className="font-display text-base md:text-lg leading-snug text-deep min-h-[2.6em] flex items-center justify-center">
                    {product.shortName}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-olive tracking-wide">{formatPrice(product.price)}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryCollections() {
  return (
    <section className="py-20 md:py-28 container-shell">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="eyebrow justify-center">Shop by category</p>
        <h2 className="display-lg mt-4">Find your <em>everyday ritual</em></h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((category, index) => (
          <Reveal key={category.slug} delay={index * 0.06}>
            <Link to={`/categories/${category.slug}`} className="group relative block h-[360px] rounded-[22px] overflow-hidden bg-[#eeeade]">
              <img src={category.image} alt="" className="absolute inset-0 w-full h-full object-contain p-10 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-3" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-cream">
                <h3 className="text-cream text-3xl mb-1">{category.name}</h3>
                <p className="text-[12px] text-cream/70 mb-4">{category.tagline}</p>
                <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-saffron">Explore <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" /></span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FeaturedProducts() {
  const featured = products.filter((p) => p.featured).slice(0, 4);
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
          <div>
            <p className="eyebrow">Loved in kitchens</p>
            <h2 className="display-lg mt-4">Featured <em>products</em></h2>
          </div>
          <Link to="/shop" className="btn btn-outline">Shop everything <ArrowRight size={16} /></Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {featured.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      </div>
    </section>
  );
}

function NewArrivals() {
  const ref = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const arrivals = products.filter((p) => p.isNew).concat(products.filter((p) => !p.isNew)).slice(0, 9);
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.arrival-card', { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.75, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 82%', once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  const scroll = (direction: number) => scroller.current?.scrollBy({ left: direction * 330, behavior: 'smooth' });
  return (
    <section ref={ref} className="py-20 md:py-28 bg-cream overflow-hidden">
      <div className="container-shell flex items-end justify-between gap-5 mb-10">
        <div>
          <p className="eyebrow">Fresh from the kitchen</p>
          <h2 className="display-lg mt-4">New <em>arrivals</em></h2>
        </div>
        <div className="hidden sm:flex gap-2">
          <button onClick={() => scroll(-1)} className="w-11 h-11 rounded-full border border-forest/25 grid place-items-center hover:bg-forest hover:text-cream transition-colors" aria-label="Previous products"><ChevronRight className="rotate-180" size={18} /></button>
          <button onClick={() => scroll(1)} className="w-11 h-11 rounded-full border border-forest/25 grid place-items-center hover:bg-forest hover:text-cream transition-colors" aria-label="Next products"><ChevronRight size={18} /></button>
        </div>
      </div>
      <div ref={scroller} className="no-scrollbar flex gap-4 overflow-x-auto px-5 md:px-[max(2.5rem,calc((100vw-1320px)/2))] pb-4 snap-x">
        {arrivals.map((product) => (
          <div key={product.id} className="arrival-card w-[260px] md:w-[300px] shrink-0 snap-start">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}

function MilletCollections() {
  return (
    <section className="py-20 md:py-28 container-shell">
      <p className="eyebrow">Explore collections</p>
      <h2 className="display-lg max-w-2xl mt-4 mb-12">A millet for <em>every moment</em></h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {collections.map((collection, index) => (
          <Reveal key={collection.name} delay={index * 0.08}>
            <Link to="/shop" className="group relative flex items-center gap-6 bg-[#eeeae0] rounded-2xl p-6 md:p-8 overflow-hidden min-h-[190px]">
              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl">{collection.name}</h3>
                <p className="text-[13px] text-ink/60 mt-2 mb-4">{collection.description}</p>
                <span className="text-[12px] font-semibold text-forest inline-flex items-center gap-2">Discover <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" /></span>
              </div>
              <img src={collection.image} alt="" className="ml-auto w-28 md:w-40 object-contain group-hover:scale-110 transition-transform duration-700" loading="lazy" />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ComboOffers() {
  const combos = products.filter((p) => p.category === 'Combo Products');
  return (
    <section className="bg-forest text-cream py-20 md:py-28 relative overflow-hidden">
      <div className="absolute -top-24 left-1/3 w-96 h-96 rounded-full border border-saffron/10" />
      <div className="container-shell relative">
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12">
          <div>
            <p className="eyebrow eyebrow-light">Better together</p>
            <h2 className="display-lg text-cream mt-4">Combo <em className="text-saffron">offers</em></h2>
            <p className="text-cream/60 text-sm mt-4 max-w-lg">Curated bundles that bring several millet favourites home in one pack.</p>
          </div>
          <Link to="/combos" className="btn btn-primary">All combos <ArrowRight size={16} /></Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-[0.82fr_2fr]">
          <Link to="/combos" className="group relative h-full min-h-[340px] rounded-[24px] overflow-hidden border border-cream/15 bg-deep shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
            <img
              src={kidsCategory}
              alt="Family sharing Thiru Foods millet combo meals"
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 pt-20">
              <p className="font-display text-3xl text-cream leading-tight">Better together.</p>
              <p className="text-[12px] text-cream/80 mt-2">Curated millet bundles for every kitchen.</p>
            </div>
          </Link>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {combos.slice(0, 6).map((combo, index) => (
              <motion.div key={combo.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.06 }}>
                <Link to={`/product/${combo.slug}`} className="group flex items-center gap-4 bg-cream/[0.07] border border-cream/12 rounded-2xl p-4 hover:bg-cream/[0.12] transition-colors h-full">
                  <div className="w-24 h-24 shrink-0 bg-white rounded-xl grid place-items-center p-2 overflow-hidden">
                    <img src={combo.images[0].src} alt={combo.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-2xl text-cream leading-tight">{combo.shortName}</p>
                    <p className="text-[11px] text-cream/50 mt-1">{combo.weight}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-saffron font-semibold">{formatPrice(combo.price)}</span>
                      <span className="price-strike text-cream/40 text-[12px]">{formatPrice(combo.compareAtPrice ?? 0)}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  const highlights = [
    { icon: Wheat, title: 'Ingredient-led', text: 'Millet, pulses, nuts and vegetables — each pack lists what goes into it.' },
    { icon: CookingPot, title: 'Prepared with care', text: 'Roasted, blended and packed into easy-to-follow cooking formats.' },
    { icon: Sparkles, title: 'Clear information', text: 'Front, back, ingredients and nutrition panels shown in every gallery.' },
  ];
  const ingredientsImage = products.find((p) => p.id === 'health-mix-300')?.images[2].src ?? products[0].images[0].src;
  return (
    <section className="py-20 md:py-28 container-shell">
      <div className="grid lg:grid-cols-2 gap-14 items-center">
        <div className="relative">
          <div className="aspect-square rounded-[28px] overflow-hidden bg-white border border-forest/10 shadow-[0_24px_60px_rgba(17,47,34,0.09)] p-4 md:p-6 grid place-items-center">
            <img src={ingredientsImage} alt="Thiru Foods Multi Millet Health Mix ingredients" className="w-full h-full object-contain" loading="lazy" />
          </div>
          <div className="absolute -bottom-6 -right-3 md:-right-6 bg-saffron text-deep p-5 rounded-2xl max-w-[210px] shadow-[0_18px_40px_rgba(17,47,34,0.16)]">
            <p className="font-display text-2xl leading-tight">From pack to plate, in minutes.</p>
          </div>
        </div>
        <div>
          <p className="eyebrow">Ingredients & preparation</p>
          <h2 className="display-lg mt-4 mb-6">Nothing to hide.<br /><em>Everything to love.</em></h2>
          <p className="text-ink/65 leading-relaxed mb-9">Every product page gives you a close-up look at the original packaging — including ingredients, nutrition and cooking instructions — so you know exactly what you are bringing into your kitchen.</p>
          <div className="space-y-6">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-5">
                <span className="w-12 h-12 rounded-full bg-forest/5 text-forest grid place-items-center shrink-0"><Icon size={21} strokeWidth={1.5} /></span>
                <div>
                  <h3 className="font-display text-2xl">{title}</h3>
                  <p className="text-[13px] text-ink/60 mt-1 leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  return (
    <section ref={ref} className="relative min-h-[75vh] flex items-center overflow-hidden">
      <motion.img style={{ y }} src={storyTexture} alt="" className="absolute inset-0 w-full h-[120%] object-cover opacity-20" loading="lazy" />
      <div className="absolute inset-0 bg-cream/85" />
      <div className="container-shell relative py-24 grid lg:grid-cols-2 gap-12">
        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="display-lg mt-5">A Chennai kitchen<br />with an <em>old soul.</em></h2>
        </div>
        <div className="flex flex-col justify-end">
          <p className="text-ink/70 leading-relaxed text-lg mb-5">Thiru Foods is a Chennai-based brand offering millet easy-to-cook products that are healthy, tasty and quick to prepare. We take the food traditions of Tamil Nadu and give them a place in busy, contemporary kitchens.</p>
          <p className="text-ink/60 leading-relaxed mb-8">Our focus stays on quality, taste and convenience — delivering the authentic power of millets straight to your home.</p>
          <MagneticButton href="/about" className="btn btn-dark self-start">More about us <ArrowRight size={16} /></MagneticButton>
        </div>
      </div>
    </section>
  );
}

function CookingInspiration() {
  const tips = [
    { title: 'A quicker weekday dosa', text: 'Keep a millet dosa mix in the pantry. Add water, rest, spread thin and enjoy with chutney.', image: products.find((p) => p.id === 'kambu-dosa-300')?.images[0].src },
    { title: 'A bowl of morning warmth', text: 'Multi Millet Health Mix works as a hot porridge or a cool drink — your morning, your way.', image: products.find((p) => p.id === 'health-mix-300')?.images[0].src },
    { title: 'Comfort in a pressure cooker', text: 'Little Millet Pongal Mix with ghee and cashews is comfort food without the long prep.', image: products.find((p) => p.id === 'pongal-300')?.images[0].src },
  ];
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row justify-between items-end gap-5 mb-12">
          <div>
            <p className="eyebrow">Cooking inspiration</p>
            <h2 className="display-lg mt-4">Simple ideas, <em>good food</em></h2>
          </div>
          <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold border-b border-forest/30 pb-1">Browse the pantry <ArrowRight size={16} /></Link>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {tips.map((tip, index) => (
            <Reveal key={tip.title} delay={index * 0.08}>
              <article className="group h-full border border-[var(--line)] rounded-2xl overflow-hidden bg-cream">
                <div className="aspect-[4/3] bg-[#f2efe4] grid place-items-center overflow-hidden">
                  <img src={tip.image} alt="" className="h-[85%] object-contain group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl mb-2">{tip.title}</h3>
                  <p className="text-[13px] text-ink/60 leading-relaxed">{tip.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-20 md:py-28 container-shell">
      <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
        <div>
          <p className="eyebrow">Good to know</p>
          <h2 className="display-lg mt-4 mb-5">Frequently<br />asked <em>questions</em></h2>
          <p className="text-[13px] text-ink/60 max-w-xs">Still curious? Reach out and we will help you find the right millet product.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-forest border-b border-forest/30 pb-1">Contact us <ArrowRight size={16} /></Link>
        </div>
        <div className="border-t border-[var(--line)]">
          {faqs.map((faq, index) => (
            <div key={faq.q} className="border-b border-[var(--line)]">
              <button onClick={() => setOpen(open === index ? -1 : index)} className="w-full flex items-center justify-between gap-6 py-6 text-left" aria-expanded={open === index}>
                <span className="font-display text-xl md:text-2xl">{faq.q}</span>
                <span className="w-8 h-8 rounded-full border border-forest/25 grid place-items-center shrink-0 text-forest">
                  {open === index ? <Minus size={15} /> : <Plus size={15} />}
                </span>
              </button>
              {open === index && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="text-[13px] text-ink/65 leading-relaxed pb-6 pr-12">{faq.a}</motion.p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="container-shell pb-20 md:pb-28">
      <div className="bg-forest text-cream rounded-[28px] px-7 py-14 md:px-16 md:py-20 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div>
          <p className="eyebrow eyebrow-light">Say hello</p>
          <h2 className="display-md text-cream mt-4 max-w-xl">Questions about millets? We would love to hear from you.</h2>
        </div>
        <MagneticButton href="/contact" className="btn btn-primary !px-8 !py-4 shrink-0">Get in touch <ArrowRight size={17} /></MagneticButton>
      </div>
    </section>
  );
}

export default function Home() {
  useSeo('Thiru Foods — Goodness in Every Grain', 'Traditional millet foods, thoughtfully crafted for modern kitchens. Shop dosa mixes, health mixes, muesli, noodles, pasta and combos.');
  const setSearchOpen = useStore((state) => state.setSearchOpen);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setSearchOpen(true); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);
  useEffect(() => { ScrollTrigger.refresh(); }, []);

  return (
    <>
      <Hero />
      <BrandIntro />
      <ProductShowcase />
      <CategoryCollections />
      <FeaturedProducts />
      <NewArrivals />
      <MilletCollections />
      <ComboOffers />
      <Highlights />
      <Story />
      <CookingInspiration />
      <FAQ />
      <ContactSection />
    </>
  );
}
