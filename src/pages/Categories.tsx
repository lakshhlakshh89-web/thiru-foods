import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories, products } from '../data/products';
import { Reveal } from '../components/Reveal';
import { useSeo } from '../lib/seo';

export default function Categories() {
  useSeo('Product Categories — Thiru Foods', 'Shop by category: Dosa Mixes, Nutri Mixes, Kids Favourite, Immunity Boosters, Diabetic Friendly Mixes and Combos.');
  return (
    <>
      <section className="bg-deep text-cream pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="container-shell">
          <p className="eyebrow eyebrow-light">Explore by collection</p>
          <h1 className="display-lg text-cream mt-5">Our <em className="text-saffron">categories</em></h1>
          <p className="text-cream/60 mt-5 max-w-xl text-sm">Find the right millet food for your kitchen, your routine and your family.</p>
        </div>
      </section>
      <section className="container-shell py-12 md:py-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((category, index) => (
          <Reveal key={category.slug} delay={index * 0.06}>
            <Link to={`/categories/${category.slug}`} className="group block relative h-[380px] rounded-[24px] overflow-hidden bg-[#eeeade]">
              <img src={category.image} alt="" className="absolute inset-0 w-full h-full object-contain p-12 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-3" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/5 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-7 text-cream">
                <p className="text-[11px] tracking-[0.16em] uppercase text-saffron mb-2">{products.filter((p) => p.category === category.name).length} products</p>
                <h2 className="text-cream text-3xl">{category.name}</h2>
                <p className="text-[12px] text-cream/65 mt-2 mb-4">{category.tagline}</p>
                <span className="inline-flex items-center gap-2 text-[12px] font-semibold">Shop collection <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" /></span>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>
    </>
  );
}
