import { create } from 'zustand';

export const useToastStore = create((set) => ({
  toasts: [],
  addToast: ({ type = 'info', message, description, product, duration = 3500 }) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    set((state) => ({
      toasts: [...state.toasts, { id, type, message, description, product }]
    }));

    if (duration > 0) {
      setTimeout(() => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id)
        }));
      }, duration);
    }
  },
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id)
    }))
}));

export const toast = {
  success: (message, description, product) =>
    useToastStore.getState().addToast({ type: 'success', message, description, product }),
  error: (message, description) =>
    useToastStore.getState().addToast({ type: 'error', message, description }),
  info: (message, description) =>
    useToastStore.getState().addToast({ type: 'info', message, description }),
  cart: (product, quantity = 1) =>
    useToastStore.getState().addToast({
      type: 'cart',
      message: 'Added to your bag',
      description: `${quantity}x ${product.name}`,
      product
    })
};

export default useToastStore;
