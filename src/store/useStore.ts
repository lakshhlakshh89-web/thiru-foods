import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { products, type Product } from '../data/products';

export type CartLine = {
  id: string;
  quantity: number;
};

type Store = {
  cart: CartLine[];
  wishlist: string[];
  cartOpen: boolean;
  searchOpen: boolean;
  mobileMenuOpen: boolean;
  toast: string | null;
  addToCart: (id: string, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  showToast: (message: string) => void;
  clearToast: () => void;
};

export const useStore = create<Store>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      cartOpen: false,
      searchOpen: false,
      mobileMenuOpen: false,
      toast: null,
      addToCart: (id, quantity = 1) =>
        set((state) => {
          const existing = state.cart.find((line) => line.id === id);
          const cart = existing
            ? state.cart.map((line) => line.id === id ? { ...line, quantity: line.quantity + quantity } : line)
            : [...state.cart, { id, quantity }];
          const product = products.find((item) => item.id === id);
          return { cart, cartOpen: true, toast: `${product?.shortName ?? 'Product'} added to bag` };
        }),
      removeFromCart: (id) => set((state) => ({ cart: state.cart.filter((line) => line.id !== id) })),
      updateQuantity: (id, quantity) => set((state) => ({
        cart: quantity <= 0
          ? state.cart.filter((line) => line.id !== id)
          : state.cart.map((line) => line.id === id ? { ...line, quantity } : line),
      })),
      clearCart: () => set({ cart: [] }),
      toggleWishlist: (id) => set((state) => {
        const saved = state.wishlist.includes(id);
        const product = products.find((item) => item.id === id);
        return {
          wishlist: saved ? state.wishlist.filter((item) => item !== id) : [...state.wishlist, id],
          toast: saved ? `${product?.shortName ?? 'Product'} removed from wishlist` : `${product?.shortName ?? 'Product'} saved to wishlist`,
        };
      }),
      setCartOpen: (open) => set({ cartOpen: open }),
      setSearchOpen: (open) => set({ searchOpen: open }),
      setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
      showToast: (message) => set({ toast: message }),
      clearToast: () => set({ toast: null }),
    }),
    {
      name: 'thiru-foods-store',
      partialize: (state) => ({ cart: state.cart, wishlist: state.wishlist }),
    },
  ),
);

export const cartSubtotal = (cart: CartLine[]) =>
  cart.reduce((total, line) => {
    const product: Product | undefined = products.find((item) => item.id === line.id);
    return total + (product?.price ?? 0) * line.quantity;
  }, 0);

export const cartCount = (cart: CartLine[]) => cart.reduce((total, line) => total + line.quantity, 0);
