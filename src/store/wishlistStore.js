import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],

      addToWishlist: (product) => {
        const { items } = get();
        if (!items.some((item) => item.id === product.id)) {
          set({ items: [...items, product] });
        }
      },

      removeFromWishlist: (productId) => {
        set({
          items: get().items.filter((item) => item.id !== productId)
        });
      },

      toggleWishlist: (product) => {
        const { items, addToWishlist, removeFromWishlist } = get();
        const exists = items.some((item) => item.id === product.id);
        if (exists) {
          removeFromWishlist(product.id);
          return false;
        } else {
          addToWishlist(product);
          return true;
        }
      },

      isWishlisted: (productId) => {
        return get().items.some((item) => item.id === productId);
      },

      getWishlistCount: () => {
        return get().items.length;
      },

      clearWishlist: () => {
        set({ items: [] });
      }
    }),
    {
      name: 'velora-wishlist-storage'
    }
  )
);

export default useWishlistStore;
