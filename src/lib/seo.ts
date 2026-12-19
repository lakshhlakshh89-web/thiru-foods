import { useEffect } from 'react';
import type { Product } from '../data/products';
import { formatPrice } from '../data/products';

const setMeta = (name: string, content: string, attribute: 'name' | 'property' = 'name') => {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, name);
    document.head.appendChild(tag);
  }
  tag.content = content;
};

export const useSeo = (title: string, description: string) => {
  useEffect(() => {
    document.title = title;
    setMeta('description', description);
    setMeta('og:title', title, 'property');
    setMeta('og:description', description, 'property');
  }, [title, description]);
};

export const useProductStructuredData = (product: Product | undefined) => {
  useEffect(() => {
    if (!product) return;
    const old = document.getElementById('product-schema');
    old?.remove();
    const script = document.createElement('script');
    script.id = 'product-schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: product.images[0]?.src,
      brand: { '@type': 'Brand', name: 'Thiru Foods' },
      offers: {
        '@type': 'Offer',
        price: product.price,
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        url: `${window.location.origin}/product/${product.slug}`,
      },
    });
    document.head.appendChild(script);
    return () => { script.remove(); };
  }, [product]);
};

export const useCollectionStructuredData = (products: Product[]) => {
  useEffect(() => {
    const old = document.getElementById('collection-schema');
    old?.remove();
    const script = document.createElement('script');
    script.id = 'collection-schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: products.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: product.name,
        url: `${window.location.origin}/product/${product.slug}`,
        image: product.images[0]?.src,
        offers: { '@type': 'Offer', price: product.price, priceCurrency: 'INR' },
      })),
    });
    document.head.appendChild(script);
    return () => { script.remove(); };
  }, [products]);
};

export { formatPrice };
