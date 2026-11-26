import React from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShoppingBag,
  Truck
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { toast } from '../store/toastStore';
import { formatPrice } from '../utils/formatPrice';
import { products } from '../data/products';
import ProductMedia from '../components/ProductMedia';

export default function Orders() {
  const { orders } = useAuthStore();
  const addToCart = useCartStore((state) => state.addToCart);

  const handleReorder = (item) => {
    const matched = products.find((prod) => prod.id === item.id);
    const p = matched || {
      id: item.id,
      name: item.name,
      price: item.price,
      images: [item.image],
      image: item.image,
      stock: 10,
      categoryName: 'Re-order'
    };
    addToCart(p, 1);
    toast.cart(p, 1);
  };

  return (
    <div style={{ backgroundColor: 'var(--color-cream)', minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* Header */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          padding: '2.5rem 0',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <div className="container">
          <span className="section-label">PURCHASE LOG</span>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 4vw, 2.8rem)',
              fontWeight: 500,
              color: 'var(--color-charcoal)'
            }}
          >
            My Orders ({orders.length})
          </h1>
        </div>
      </div>

      <div className="container" style={{ marginTop: '2.5rem' }}>
        {orders.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              backgroundColor: '#FFFFFF',
              borderRadius: '20px',
              padding: '4rem 2rem',
              border: '1px solid var(--border-subtle)',
              maxWidth: '520px',
              margin: '0 auto'
            }}
          >
            <Package size={48} style={{ color: 'var(--color-muted-gray)', marginBottom: '1rem' }} />
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', marginBottom: '0.5rem' }}>
              No Orders Placed Yet
            </h3>
            <p style={{ color: 'var(--color-muted-gray)', marginBottom: '1.75rem' }}>
              You haven't placed any orders with VELORA yet. Explore our curated collections.
            </p>
            <Link to="/shop" className="btn btn-primary">
              Discover Products <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {orders.map((order) => {
              const formattedDate = new Date(order.date).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              });

              return (
                <div
                  key={order.id}
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '20px',
                    border: '1px solid var(--border-subtle)',
                    overflow: 'hidden',
                    boxShadow: '0 4px 16px rgba(37, 40, 32, 0.04)'
                  }}
                >
                  {/* Order Top Meta Bar */}
                  <div
                    style={{
                      padding: '1.25rem 1.75rem',
                      backgroundColor: 'var(--color-cream-light)',
                      borderBottom: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '1rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                      <div>
                        <span style={{ fontSize: '0.74rem', color: 'var(--color-muted-gray)', display: 'block' }}>
                          Order ID
                        </span>
                        <strong style={{ fontSize: '0.92rem' }}>#{order.id}</strong>
                      </div>

                      <div>
                        <span style={{ fontSize: '0.74rem', color: 'var(--color-muted-gray)', display: 'block' }}>
                          Date Placed
                        </span>
                        <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{formattedDate}</span>
                      </div>

                      <div>
                        <span style={{ fontSize: '0.74rem', color: 'var(--color-muted-gray)', display: 'block' }}>
                          Total Amount
                        </span>
                        <strong style={{ fontSize: '0.92rem' }}>{formatPrice(order.total)}</strong>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span
                        className="badge"
                        style={{
                          backgroundColor:
                            order.status === 'Delivered'
                              ? 'var(--color-soft-sage)'
                              : 'var(--color-soft-sage-light)',
                          color: 'var(--color-sage-dark)'
                        }}
                      >
                        {order.status === 'Delivered' ? (
                          <CheckCircle2 size={13} />
                        ) : (
                          <Clock size={13} />
                        )}
                        {order.status}
                      </span>
                    </div>
                  </div>

                  {/* Items in this order */}
                  <div style={{ padding: '1.75rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {order.items?.map((item, idx) => (
                        <div
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '1rem',
                            flexWrap: 'wrap'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                            <div
                              style={{
                                width: '56px',
                                height: '68px',
                                borderRadius: '8px',
                                overflow: 'hidden',
                                backgroundColor: '#F3EFE7',
                                flexShrink: 0
                              }}
                            >
                              <ProductMedia
                                product={
                                  products.find((prod) => prod.id === item.id) || {
                                    id: item.id,
                                    name: item.name,
                                    image: item.image
                                  }
                                }
                                alt={item.name}
                              />
                            </div>
                            <div>
                              <h4 style={{ fontSize: '0.94rem', fontWeight: 600, marginBottom: '2px' }}>
                                {item.name}
                              </h4>
                              <span style={{ fontSize: '0.8rem', color: 'var(--color-muted-gray)' }}>
                                Quantity: {item.quantity} × {formatPrice(item.price)}
                              </span>
                            </div>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                              {formatPrice(item.price * item.quantity)}
                            </span>
                            <button
                              onClick={() => handleReorder(item)}
                              className="btn btn-secondary btn-sm"
                              style={{ fontSize: '0.78rem', padding: '6px 12px' }}
                            >
                              Buy Again
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Delivery & Payment details footer */}
                    <div
                      style={{
                        marginTop: '1.5rem',
                        paddingTop: '1.25rem',
                        borderTop: '1px solid var(--border-subtle)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.82rem',
                        color: 'var(--color-muted-gray)',
                        flexWrap: 'wrap',
                        gap: '0.5rem'
                      }}
                    >
                      <span>
                        Delivered to: <strong>{order.deliveryAddress?.city}</strong> (
                        {order.deliveryAddress?.pincode})
                      </span>
                      <span>
                        Paid via: <strong>{order.paymentMethod}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
