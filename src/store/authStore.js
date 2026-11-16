import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: {
        id: 'usr-default',
        name: 'Aria Sharma',
        email: 'aria.sharma@example.com',
        phone: '+91 98765 43210',
        joinedDate: 'October 2024',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        addresses: [
          {
            id: 'addr-1',
            type: 'Home',
            name: 'Aria Sharma',
            phone: '+91 98765 43210',
            street: 'Flat 402, Magnolia Court, Indiranagar',
            city: 'Bengaluru',
            state: 'Karnataka',
            pincode: '560038',
            isDefault: true
          }
        ]
      },
      isAuthenticated: true,
      orders: [
        {
          id: 'VEL-89241',
          date: '2026-11-10T14:30:00Z',
          status: 'Delivered',
          items: [
            {
              id: 'fsh-01',
              name: 'Washed French Linen Camp Collar Shirt',
              price: 2899,
              quantity: 1,
              image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=300&q=80'
            },
            {
              id: 'hom-02',
              name: 'Wild Amber & Cedarwood Botanical Soy Candle',
              price: 899,
              quantity: 2,
              image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=300&q=80'
            }
          ],
          subtotal: 4697,
          discount: 469,
          shipping: 0,
          total: 4228,
          paymentMethod: 'UPI (GPay / PhonePe)',
          deliveryAddress: {
            name: 'Aria Sharma',
            street: 'Flat 402, Magnolia Court, Indiranagar',
            city: 'Bengaluru',
            state: 'Karnataka',
            pincode: '560038'
          }
        }
      ],

      login: (email, password) => {
        // Mock authentication
        set({
          isAuthenticated: true,
          user: {
            id: 'usr-' + Date.now(),
            name: email.split('@')[0].replace('.', ' '),
            email,
            phone: '+91 98765 43210',
            joinedDate: 'Just now',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
            addresses: []
          }
        });
        return { success: true };
      },

      signup: (name, email, password, phone) => {
        set({
          isAuthenticated: true,
          user: {
            id: 'usr-' + Date.now(),
            name,
            email,
            phone: phone || '+91 99999 88888',
            joinedDate: 'Just now',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
            addresses: []
          }
        });
        return { success: true };
      },

      logout: () => {
        set({
          isAuthenticated: false,
          user: null
        });
      },

      updateUser: (updatedData) => {
        set((state) => ({
          user: { ...state.user, ...updatedData }
        }));
      },

      addOrder: (order) => {
        set((state) => ({
          orders: [order, ...state.orders]
        }));
      }
    }),
    {
      name: 'velora-auth-storage'
    }
  )
);

export default useAuthStore;
