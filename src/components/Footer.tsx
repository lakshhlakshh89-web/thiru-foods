import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { categories } from '../data/products';

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-deep text-cream/75 pt-16 md:pt-24">
      <div className="container-shell">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] pb-14">
          <div>
            <Link to="/" className="inline-block mb-6 font-display text-4xl leading-none text-cream">
              Thiru<span className="text-saffron">Foods</span>
            </Link>
            <p className="font-display text-3xl text-cream leading-tight mb-4">Goodness in Every Grain.</p>
            <p className="text-[13px] leading-relaxed max-w-sm">
              Traditional millet foods, thoughtfully crafted for modern kitchens. Based in Chennai, Tamil Nadu.
            </p>
            <div className="flex gap-3 mt-7">
              {[
                { short: 'IG', href: 'https://www.instagram.com/thirufoods.in/', label: 'Instagram' },
                { short: 'FB', href: 'https://www.facebook.com/Thirufoods.in/', label: 'Facebook' },
                { short: 'YT', href: 'https://youtube.com/@millet-products', label: 'YouTube' },
                { short: 'IN', href: 'https://www.linkedin.com/in/thirufoods-in-33bb44209/', label: 'LinkedIn' },
              ].map(({ short, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="w-10 h-10 rounded-full border border-cream/20 grid place-items-center hover:bg-saffron hover:text-deep hover:border-saffron transition-colors text-[10px] font-bold tracking-wide">
                  {short}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-cream text-sm font-semibold mb-6">Shop</h3>
            <ul className="space-y-3 text-[13px]">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link to={`/categories/${category.slug}`} className="hover:text-saffron transition-colors">{category.name}</Link>
                </li>
              ))}
              <li><Link to="/combos" className="hover:text-saffron transition-colors">All Combos</Link></li>
              <li><Link to="/wishlist" className="hover:text-saffron transition-colors">My Wishlist</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-cream text-sm font-semibold mb-6">Company</h3>
            <ul className="space-y-3 text-[13px]">
              <li><Link to="/about" className="hover:text-saffron transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-saffron transition-colors">Contact Us</Link></li>
              <li><Link to="/track-order" className="hover:text-saffron transition-colors">Track Order</Link></li>
              <li><Link to="/shop" className="hover:text-saffron transition-colors">All Products</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-cream text-sm font-semibold mb-6">Visit & Connect</h3>
            <ul className="space-y-4 text-[13px]">
              <li className="flex gap-3"><MapPin size={16} className="shrink-0 text-saffron mt-0.5" /> No 194, Labour Colony 1st Street, Guindy, Chennai 600032</li>
              <li className="flex gap-3"><Phone size={16} className="shrink-0 text-saffron" /><a href="tel:+919842045026" className="hover:text-saffron">+91 98420 45026</a></li>
              <li className="flex gap-3"><Mail size={16} className="shrink-0 text-saffron" /><a href="mailto:thirufoodsofficial@gmail.com" className="hover:text-saffron break-all">thirufoodsofficial@gmail.com</a></li>
            </ul>
            <a href="mailto:thirufoodsofficial@gmail.com" className="inline-flex items-center gap-2 mt-6 text-saffron text-sm font-semibold border-b border-saffron/40 pb-1 hover:border-saffron">
              Write to us <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="border-t border-cream/12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.04em]">
          <p>© {currentYear} Thiru Foods. All rights reserved.</p>
          <p>Chennai, Tamil Nadu · Crafted with care</p>
        </div>
      </div>
    </footer>
  );
}
