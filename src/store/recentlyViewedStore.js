import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useRecentlyViewedStore = create(
  persist(
    (set, get) => ({
      recentProducts: [],

      addRecentlyViewed: (product) => {
        const { recentProducts } = get();
        // Remove product if already exists, then prepend
        const filtered = recentProducts.filter((p) => p.id !== product.id);
        const updated = [product, ...filtered].slice(0, 8); // keep last 8
        set({ recentProducts: updated });
      },

      clearRecentlyViewed: () => {
        set({ recentProducts: [] });
      }
    }),
    {
      name: 'velora-recently-viewed'
    }
  )
);

export default useRecentlyViewedStore;
