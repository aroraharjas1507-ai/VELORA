import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  Package,
  Truck,
  MapPin,
  Calendar,
  ArrowRight,
  Sparkles,
  ShoppingBag
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { formatPrice } from '../utils/formatPrice';

export default function OrderSuccess() {
  const { orderId } = useParams();
  const { orders } = useAuthStore();

  // Find order or create fallback
  const order = orders.find((o) => o.id === orderId) || orders[0] || {
    id: orderId || 'VEL-88231',
    date: new Date().toISOString(),
    items: [],
    subtotal: 2899,
    discount: 289,
    shipping: 0,
    total: 2610,
    paymentMethod: 'UPI',
    deliveryAddress: {
      name: 'Valued Customer',
      street: 'Flat 402, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038'
    }
  };

  const formattedDate = new Date(order.date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div style={{ backgroundColor: 'var(--color-cream)', minHeight: '100vh', padding: '4rem 1.5rem' }}>
      <div style={{ maxWidth: '780px', margin: '0 auto' }}>
        {/* Success Card Header */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            padding: 'clamp(2rem, 5vw, 3.5rem)',
            textAlign: 'center',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 12px 36px rgba(37, 40, 32, 0.06)',
            marginBottom: '2rem'
          }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-soft-sage)',
              color: 'var(--color-sage-dark)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto'
            }}
          >
            <CheckCircle2 size={44} />
          </div>

          <span className="section-label">ORDER CONFIRMED</span>

          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 4vw, 2.8rem)',
              fontWeight: 500,
              color: 'var(--color-charcoal)',
              marginBottom: '0.75rem'
            }}
          >
            Thank You For Your Order!
          </h1>

          <p
            style={{
              fontSize: '1.05rem',
              color: 'var(--color-charcoal-light)',
              lineHeight: 1.6,
              maxWidth: '520px',
              margin: '0 auto 1.5rem auto'
            }}
          >
            We have received your order <strong>#{order.id}</strong>. A confirmation email with
            tracking details has been dispatched.
          </p>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'var(--color-cream)',
              padding: '8px 16px',
              borderRadius: '9999px',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--color-charcoal)'
            }}
          >
            <Calendar size={15} style={{ color: 'var(--color-sage-dark)' }} />
            <span>Order Placed: {formattedDate}</span>
          </div>
        </div>

        {/* Order Details & Summary Card */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            padding: '2.5rem',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 8px 24px rgba(37, 40, 32, 0.04)',
            marginBottom: '2.5rem'
          }}
        >
          {/* Timeline Step */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '2rem',
              borderBottom: '1px solid var(--border-subtle)',
              marginBottom: '2rem',
              flexWrap: 'wrap',
              gap: '1rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-soft-sage-light)',
                  color: 'var(--color-sage-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Truck size={20} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.98rem', fontWeight: 600 }}>Estimated Delivery</h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--color-muted-gray)', margin: 0 }}>
                  In 3 to 5 business days via carbon-neutral courier
                </p>
              </div>
            </div>

            <span className="badge badge-new" style={{ padding: '6px 14px' }}>
              Preparing for Dispatch
            </span>
          </div>

          {/* Items Purchased List */}
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.25rem',
              marginBottom: '1.25rem'
            }}
          >
            Ordered Items
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            {order.items?.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  paddingBottom: '12px',
                  borderBottom: '1px solid var(--border-subtle)'
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: '54px',
                    height: '66px',
                    borderRadius: '8px',
                    objectFit: 'cover',
                    backgroundColor: '#F3EFE7'
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h4
                    style={{
                      fontSize: '0.92rem',
                      fontWeight: 600,
                      lineHeight: 1.3,
                      marginBottom: '2px'
                    }}
                  >
                    {item.name}
                  </h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-muted-gray)' }}>
                    Qty: {item.quantity} × {formatPrice(item.price)}
                  </span>
                </div>
                <span style={{ fontSize: '0.95rem', fontWeight: 600 }}>
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Shipping & Payment Meta */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1.5rem',
              padding: '1.5rem',
              backgroundColor: 'var(--color-cream-light)',
              borderRadius: '14px',
              border: '1px solid var(--border-subtle)',
              marginBottom: '2rem'
            }}
            className="success-meta-grid"
          >
            <div>
              <span
                style={{
                  display: 'block',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--color-muted-gray)',
                  marginBottom: '4px'
                }}
              >
                Shipping Address
              </span>
              <p style={{ fontSize: '0.86rem', color: 'var(--color-charcoal)', margin: 0, lineHeight: 1.5 }}>
                {order.deliveryAddress?.name}
                <br />
                {order.deliveryAddress?.street}
                <br />
                {order.deliveryAddress?.city}, {order.deliveryAddress?.state} -{' '}
                {order.deliveryAddress?.pincode}
              </p>
            </div>

            <div>
              <span
                style={{
                  display: 'block',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--color-muted-gray)',
                  marginBottom: '4px'
                }}
              >
                Payment Summary
              </span>
              <p style={{ fontSize: '0.86rem', color: 'var(--color-charcoal)', margin: 0, lineHeight: 1.5 }}>
                Method: <strong>{order.paymentMethod}</strong>
                <br />
                Status: <strong style={{ color: 'var(--color-sage-dark)' }}>Authorized</strong>
                <br />
                Total Paid: <strong>{formatPrice(order.total)}</strong>
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/shop" className="btn btn-primary" style={{ flex: 1 }}>
              <ShoppingBag size={18} /> Continue Shopping
            </Link>
            <Link to="/orders" className="btn btn-secondary" style={{ flex: 1 }}>
              View All Orders →
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .success-meta-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
