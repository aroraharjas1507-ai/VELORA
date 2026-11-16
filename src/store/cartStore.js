import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      coupon: null, // { code: 'VELORA10', discountPercent: 10 }
      deliveryMethod: 'standard', // 'standard' or 'express'

      addToCart: (product, quantity = 1, options = {}) => {
        const { items } = get();
        const existingIndex = items.findIndex(
          (item) => item.product.id === product.id
        );

        if (existingIndex > -1) {
          const updatedItems = [...items];
          const currentItem = updatedItems[existingIndex];
          const newQty = Math.min(
            currentItem.quantity + quantity,
            product.stock || 99
          );
          updatedItems[existingIndex] = {
            ...currentItem,
            quantity: newQty,
            options: { ...currentItem.options, ...options }
          };
          set({ items: updatedItems });
        } else {
          set({
            items: [
              ...items,
              {
                product,
                quantity: Math.min(quantity, product.stock || 99),
                options
              }
            ]
          });
        }
      },

      removeFromCart: (productId) => {
        set({
          items: get().items.filter((item) => item.product.id !== productId)
        });
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set({
          items: get().items.map((item) => {
            if (item.product.id === productId) {
              const maxStock = item.product.stock || 99;
              return {
                ...item,
                quantity: Math.min(quantity, maxStock)
              };
            }
            return item;
          })
        });
      },

      clearCart: () => {
        set({ items: [], coupon: null });
      },

      setDeliveryMethod: (method) => {
        set({ deliveryMethod: method });
      },

      applyCoupon: (code) => {
        const cleanCode = code.trim().toUpperCase();
        if (cleanCode === 'VELORA10') {
          set({
            coupon: { code: 'VELORA10', discountPercent: 10, label: '10% Off Entire Order' }
          });
          return { success: true, message: 'Coupon VELORA10 applied: 10% discount!' };
        } else if (cleanCode === 'WELCOME200') {
          set({
            coupon: { code: 'WELCOME200', discountAmount: 200, label: '₹200 Off Welcome Gift' }
          });
          return { success: true, message: 'Coupon WELCOME200 applied: ₹200 off!' };
        } else if (cleanCode === 'JOY20') {
          set({
            coupon: { code: 'JOY20', discountPercent: 20, label: '20% Off Festive Delight' }
          });
          return { success: true, message: 'Coupon JOY20 applied: 20% discount!' };
        }
        return { success: false, message: 'Invalid or expired coupon code. Try "VELORA10"' };
      },

      removeCoupon: () => {
        set({ coupon: null });
      },

      // Computed Selectors
      getCartCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getSubtotal: () => {
        return get().items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },

      getDiscountAmount: () => {
        const subtotal = get().getSubtotal();
        const { coupon } = get();
        if (!coupon) return 0;
        if (coupon.discountPercent) {
          return Math.round((subtotal * coupon.discountPercent) / 100);
        }
        if (coupon.discountAmount) {
          return Math.min(coupon.discountAmount, subtotal);
        }
        return 0;
      },

      getShippingFee: () => {
        const subtotal = get().getSubtotal();
        const { deliveryMethod } = get();
        if (subtotal === 0) return 0;
        if (deliveryMethod === 'express') return 149;
        // Standard delivery is free above ₹999, else ₹99
        return subtotal >= 999 ? 0 : 99;
      },

      getEstimatedTax: () => {
        // Indian GST is usually included in MRP, but we calculate a transparent 5% breakdown
        const subtotal = get().getSubtotal() - get().getDiscountAmount();
        return Math.max(0, Math.round(subtotal * 0.05));
      },

      getGrandTotal: () => {
        const subtotal = get().getSubtotal();
        if (subtotal === 0) return 0;
        const discount = get().getDiscountAmount();
        const shipping = get().getShippingFee();
        return Math.max(0, subtotal - discount + shipping);
      }
    }),
    {
      name: 'velora-cart-storage'
    }
  )
);

export default useCartStore;
