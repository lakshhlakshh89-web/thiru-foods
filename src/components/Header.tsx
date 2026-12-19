import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, X, Phone } from 'lucide-react';
import { cartCount, useStore } from '../store/useStore';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/categories' },
  { label: 'Combos', to: '/combos' },
  { label: 'Our Story', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const location = useLocation();
  const cart = useStore((state) => state.cart);
  const wishlist = useStore((state) => state.wishlist);
  const setCartOpen = useStore((state) => state.setCartOpen);
  const setSearchOpen = useStore((state) => state.setSearchOpen);
  const mobileMenuOpen = useStore((state) => state.mobileMenuOpen);
  const setMobileMenuOpen = useStore((state) => state.setMobileMenuOpen);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(latest > previous && latest > 180 && !mobileMenuOpen);
    setCondensed(latest > 40);
  });

  useEffect(() => { setMobileMenuOpen(false); }, [location.pathname, setMobileMenuOpen]);

  return (
    <>
      <div className="bg-deep text-cream/85 text-[11px] tracking-[0.08em]">
        <div className="container-shell flex items-center justify-between h-9">
          <p className="hidden sm:block">Free shipping on orders above ₹999 · Pan India delivery</p>
          <p className="sm:hidden">Free shipping above ₹999</p>
          <a href="tel:+919842045026" className="flex items-center gap-2 hover:text-saffron transition-colors">
            <Phone size={12} /> +91 98420 45026
          </a>
        </div>
      </div>
      <motion.header
        variants={{ visible: { y: 0 }, hidden: { y: '-100%' } }}
        animate={hidden ? 'hidden' : 'visible'}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-[var(--line)]"
      >
        <div className={`container-shell flex items-center justify-between transition-all duration-300 ${condensed ? 'h-[72px]' : 'h-[88px]'}`}>
          <button
            className="lg:hidden p-2 -ml-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <Link to="/" className="relative flex flex-col justify-center leading-none" aria-label="Thiru Foods home">
            <span className={`font-display font-semibold tracking-[-0.035em] text-deep transition-all duration-300 ${condensed ? 'text-[25px] md:text-[28px]' : 'text-[29px] md:text-[34px]'}`}>
              Thiru<span className="text-saffron">Foods</span>
            </span>
            <span className="mt-1 text-[7px] uppercase tracking-[0.32em] text-olive">Goodness in every grain</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-[13px] font-medium tracking-[0.02em] relative py-2 transition-colors ${isActive ? 'text-forest' : 'text-ink/70 hover:text-forest'}`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && <motion.span layoutId="nav-underline" className="absolute left-0 right-0 bottom-0 h-[2px] bg-saffron rounded-full" />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button onClick={() => setSearchOpen(true)} className="p-2.5 rounded-full hover:bg-forest/5 transition-colors" aria-label="Search products">
              <Search size={19} strokeWidth={1.7} />
            </button>
            <Link to="/wishlist" className="p-2.5 rounded-full hover:bg-forest/5 transition-colors relative" aria-label={`Wishlist, ${wishlist.length} items`}>
              <Heart size={19} strokeWidth={1.7} />
              {wishlist.length > 0 && <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-saffron text-[9px] font-bold text-deep grid place-items-center">{wishlist.length}</span>}
            </Link>
            <button onClick={() => setCartOpen(true)} className="p-2.5 rounded-full hover:bg-forest/5 transition-colors relative" aria-label={`Shopping bag, ${cartCount(cart)} items`}>
              <ShoppingBag size={19} strokeWidth={1.7} />
              {cartCount(cart) > 0 && <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-forest text-[9px] font-bold text-cream grid place-items-center">{cartCount(cart)}</span>}
            </button>
            <Link to="/checkout" className="hidden sm:inline-flex btn btn-dark ml-1 !min-h-[42px] !px-5 !py-2 !text-[12px]">Checkout</Link>
          </div>
        </div>
      </motion.header>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="lg:hidden fixed inset-x-0 top-[72px] z-30 bg-cream border-b border-[var(--line)] shadow-xl max-h-[calc(100vh-72px)] overflow-y-auto"
        >
          <nav className="container-shell py-7 flex flex-col" aria-label="Mobile navigation">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `font-display text-3xl py-3 border-b border-[var(--line)] ${isActive ? 'text-saffron' : 'text-deep'}`}
              >
                <span className="text-[11px] font-body text-olive mr-3">0{index + 1}</span>
                {link.label}
              </NavLink>
            ))}
            <Link to="/track-order" className="mt-6 text-sm font-semibold text-forest">Track an order →</Link>
          </nav>
        </motion.div>
      )}
    </>
  );
}
