import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { categories, products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useSeo, useCollectionStructuredData } from '../lib/seo';

export default function CategoryPage() {
  const { slug } = useParams();
  const category = categories.find((item) => item.slug === slug);
  const list = products.filter((product) => product.category === category?.name);
  useSeo(`${category?.name ?? 'Category'} — Thiru Foods`, category?.tagline ?? 'Explore Thiru Foods millet collections.');
  useCollectionStructuredData(list);

  if (!category) {
    return (
      <div className="container-shell py-32 text-center">
        <h1 className="display-md">Category not found</h1>
        <Link to="/categories" className="btn btn-dark mt-8">View all categories</Link>
      </div>
    );
  }

  return (
    <>
      <section className="relative bg-deep text-cream py-20 md:py-28 overflow-hidden">
        <img src={category.image} alt="" className="absolute right-0 top-0 h-full w-1/2 object-contain p-10 opacity-20" />
        <div className="container-shell relative">
          <Link to="/categories" className="inline-flex items-center gap-2 text-[12px] text-cream/60 hover:text-saffron mb-6"><ArrowLeft size={14} /> All categories</Link>
          <p className="eyebrow eyebrow-light">Collection</p>
          <h1 className="display-lg text-cream mt-4">{category.name}</h1>
          <p className="text-cream/60 mt-4 text-sm">{category.tagline}</p>
        </div>
      </section>
      <section className="container-shell py-12 md:py-20">
        <div className="flex items-center justify-between mb-8">
          <p className="text-[13px] text-ink/60">{list.length} product{list.length === 1 ? '' : 's'}</p>
          <Link to="/shop" className="inline-flex items-center gap-2 text-[13px] font-semibold text-forest border-b border-forest/30 pb-1">Shop all <ArrowRight size={15} /></Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5">
          {list.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      </section>
    </>
  );
}
