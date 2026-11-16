import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  Tag,
  ShieldCheck,
  CheckCircle2,
  X,
  RotateCcw
} from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { toast } from '../store/toastStore';
import { formatPrice } from '../utils/formatPrice';

export default function Cart() {
  const navigate = useNavigate();
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    coupon,
    applyCoupon,
    removeCoupon,
    getSubtotal,
    getDiscountAmount,
    getShippingFee,
    getGrandTotal
  } = useCartStore();

  const [couponCodeInput, setCouponCodeInput] = useState('');

  const subtotal = getSubtotal();
  const discount = getDiscountAmount();
  const shipping = getShippingFee();
  const grandTotal = getGrandTotal();

  // Free shipping calculation (Free above ₹999)
  const freeShippingThreshold = 999;
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponCodeInput.trim()) return;

    const res = applyCoupon(couponCodeInput);
    if (res.success) {
      toast.success('Promo Code Applied', res.message);
      setCouponCodeInput('');
    } else {
      toast.error('Invalid Promo Code', res.message);
    }
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    toast.info('Coupon Removed');
  };

  if (items.length === 0) {
    return (
      <div
        style={{
          backgroundColor: 'var(--color-cream)',
          minHeight: '75vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4rem 1.5rem'
        }}
      >
        <div
          style={{
            maxWidth: '480px',
            textAlign: 'center',
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            padding: '3.5rem 2.5rem',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 12px 36px rgba(37, 40, 32, 0.06)'
          }}
        >
          <div
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-soft-sage)',
              color: 'var(--color-sage-dark)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto'
            }}
          >
            <ShoppingBag size={32} />
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2rem',
              color: 'var(--color-charcoal)',
              marginBottom: '0.75rem'
            }}
          >
            Your Cart Is Feeling Lonely.
          </h2>

          <p
            style={{
              color: 'var(--color-muted-gray)',
              fontSize: '1rem',
              lineHeight: 1.6,
              marginBottom: '2rem'
            }}
          >
            Looks like you haven't discovered your favorites yet. Explore our curated collections of
            tactile home, fashion, and mindful rituals.
          </p>

          <Link to="/shop" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
            Start Shopping <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'var(--color-cream)', minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* Page Title */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          padding: '2.5rem 0',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <div className="container">
          <span className="section-label">YOUR SELECTION</span>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 4vw, 2.8rem)',
              fontWeight: 500,
              color: 'var(--color-charcoal)'
            }}
          >
            Shopping Bag
          </h1>
        </div>
      </div>

      <div className="container" style={{ marginTop: '2.5rem' }}>
        {/* Free Shipping Progress Notification Banner */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            padding: '1.25rem 1.75rem',
            border: '1px solid var(--border-subtle)',
            marginBottom: '2rem',
            boxShadow: '0 2px 8px rgba(37, 40, 32, 0.04)'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.65rem',
              fontSize: '0.88rem',
              fontWeight: 600
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={16} style={{ color: 'var(--color-terracotta)' }} />
              <span>
                {amountNeededForFreeShipping === 0 ? (
                  <strong style={{ color: 'var(--color-sage-dark)' }}>
                    You have unlocked FREE Standard Shipping! 🎉
                  </strong>
                ) : (
                  <>
                    Add <strong>{formatPrice(amountNeededForFreeShipping)}</strong> more to unlock{' '}
                    <strong>FREE Delivery</strong>
                  </>
                )}
              </span>
            </div>
            <span style={{ fontSize: '0.82rem', color: 'var(--color-muted-gray)' }}>
              {freeShippingProgress}%
            </span>
          </div>

          {/* Progress track */}
          <div
            style={{
              width: '100%',
              height: '8px',
              backgroundColor: 'var(--color-cream)',
              borderRadius: '9999px',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                width: `${freeShippingProgress}%`,
                height: '100%',
                backgroundColor:
                  amountNeededForFreeShipping === 0
                    ? 'var(--color-sage)'
                    : 'var(--color-terracotta)',
                borderRadius: '9999px',
                transition: 'width 0.4s ease'
              }}
            />
          </div>
        </div>

        {/* 2-Column Layout: Cart Items List & Order Summary */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '2.5rem',
            alignItems: 'start'
          }}
          className="cart-layout-grid"
        >
          {/* Left: Items List (Span 8) */}
          <div style={{ gridColumn: 'span 8' }} className="cart-items-col">
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '20px',
                padding: '1.75rem',
                border: '1px solid var(--border-subtle)',
                boxShadow: '0 4px 16px -2px rgba(37, 40, 32, 0.04)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '1.25rem',
                  borderBottom: '1px solid var(--border-subtle)',
                  marginBottom: '1rem'
                }}
              >
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                  Items in Bag ({items.length})
                </h3>
                <button
                  onClick={clearCart}
                  style={{
                    fontSize: '0.82rem',
                    color: 'var(--color-muted-gray)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <RotateCcw size={13} /> Clear Bag
                </button>
              </div>

              {/* Items Table/List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {items.map((item) => {
                  const p = item.product;
                  const itemTotal = p.price * item.quantity;
                  const img = p.images?.[0] || p.image;

                  return (
                    <div
                      key={p.id}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '90px 1fr auto',
                        gap: '1.25rem',
                        alignItems: 'center',
                        paddingBottom: '1.5rem',
                        borderBottom: '1px solid var(--border-subtle)'
                      }}
                      className="cart-item-row"
                    >
                      {/* Product Thumbnail */}
                      <Link
                        to={`/product/${p.id}`}
                        style={{
                          width: '90px',
                          height: '110px',
                          borderRadius: '10px',
                          overflow: 'hidden',
                          backgroundColor: '#F3EFE7',
                          flexShrink: 0,
                          display: 'block'
                        }}
                      >
                        <img
                          src={img}
                          alt={p.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </Link>

                      {/* Product Info */}
                      <div>
                        <span
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                            color: 'var(--color-sage-dark)'
                          }}
                        >
                          {p.categoryName}
                        </span>
                        <Link to={`/product/${p.id}`}>
                          <h4
                            style={{
                              fontSize: '0.98rem',
                              fontWeight: 600,
                              color: 'var(--color-charcoal)',
                              lineHeight: 1.35,
                              marginBottom: '0.35rem'
                            }}
                          >
                            {p.name}
                          </h4>
                        </Link>
                        <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                          {formatPrice(p.price)} each
                        </span>

                        {/* Stepper for mobile / inline */}
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            marginTop: '0.75rem'
                          }}
                        >
                          <div
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              border: '1px solid var(--border-medium)',
                              borderRadius: '8px',
                              padding: '2px'
                            }}
                          >
                            <button
                              onClick={() => updateQuantity(p.id, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              style={{
                                width: '28px',
                                height: '28px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                              }}
                            >
                              <Minus size={14} />
                            </button>
                            <span
                              style={{
                                width: '30px',
                                textAlign: 'center',
                                fontSize: '0.86rem',
                                fontWeight: 700
                              }}
                            >
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(p.id, item.quantity + 1)}
                              disabled={item.quantity >= (p.stock || 99)}
                              aria-label="Increase quantity"
                              style={{
                                width: '28px',
                                height: '28px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                              }}
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(p.id)}
                            aria-label="Remove item"
                            style={{
                              fontSize: '0.78rem',
                              color: 'var(--color-muted-gray)',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-terracotta)')}
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.color = 'var(--color-muted-gray)')
                            }
                          >
                            <Trash2 size={14} /> Remove
                          </button>
                        </div>
                      </div>

                      {/* Line Item Total */}
                      <div style={{ textAlign: 'right' }}>
                        <span
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.25rem',
                            fontWeight: 600,
                            color: 'var(--color-charcoal)'
                          }}
                        >
                          {formatPrice(itemTotal)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Actions */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '1.5rem',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}
              >
                <Link
                  to="/shop"
                  style={{
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: 'var(--color-charcoal)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  ← Continue Exploring
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Order Summary Sidebar (Span 4) */}
          <div style={{ gridColumn: 'span 4' }} className="cart-summary-col">
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '20px',
                padding: '2rem 1.75rem',
                border: '1px solid var(--border-subtle)',
                boxShadow: '0 8px 30px rgba(37, 40, 32, 0.06)',
                position: 'sticky',
                top: '90px'
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.35rem',
                  marginBottom: '1.5rem',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid var(--border-subtle)'
                }}
              >
                Order Summary
              </h3>

              {/* Price Breakdown */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem',
                  fontSize: '0.92rem',
                  marginBottom: '1.5rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--color-charcoal-light)' }}>Subtotal</span>
                  <span style={{ fontWeight: 600 }}>{formatPrice(subtotal)}</span>
                </div>

                {discount > 0 && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      color: 'var(--color-terracotta)',
                      fontWeight: 600
                    }}
                  >
                    <span>Promo Discount ({coupon?.code})</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--color-charcoal-light)' }}>Estimated Delivery</span>
                  <span>
                    {shipping === 0 ? (
                      <strong style={{ color: 'var(--color-sage-dark)' }}>FREE</strong>
                    ) : (
                      formatPrice(shipping)
                    )}
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.8rem',
                    color: 'var(--color-muted-gray)'
                  }}
                >
                  <span>Estimated Tax (5% GST included)</span>
                  <span>{formatPrice(Math.round(subtotal * 0.05))}</span>
                </div>
              </div>

              {/* Grand Total Row */}
              <div
                style={{
                  paddingTop: '1.25rem',
                  borderTop: '1.5px solid var(--border-medium)',
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  marginBottom: '1.75rem'
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.15rem',
                      fontWeight: 600,
                      display: 'block'
                    }}
                  >
                    Grand Total
                  </span>
                  <span style={{ fontSize: '0.74rem', color: 'var(--color-muted-gray)' }}>
                    Inclusive of all taxes
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.85rem',
                    fontWeight: 700,
                    color: 'var(--color-charcoal)'
                  }}
                >
                  {formatPrice(grandTotal)}
                </span>
              </div>

              {/* Coupon Code Input */}
              <div style={{ marginBottom: '1.75rem' }}>
                {coupon ? (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: 'var(--color-soft-sage-light)',
                      border: '1px solid var(--color-sage)',
                      borderRadius: '8px',
                      padding: '8px 12px',
                      fontSize: '0.85rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Tag size={15} style={{ color: 'var(--color-sage-dark)' }} />
                      <strong style={{ color: 'var(--color-sage-dark)' }}>{coupon.code}</strong>
                      <span style={{ fontSize: '0.78rem', color: 'var(--color-charcoal)' }}>
                        applied
                      </span>
                    </div>
                    <button
                      onClick={handleRemoveCoupon}
                      aria-label="Remove coupon"
                      style={{ color: 'var(--color-terracotta)', padding: '2px' }}
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div>
                    <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '8px' }}>
                      <input
                        type="text"
                        placeholder="Coupon code (e.g. VELORA10)"
                        value={couponCodeInput}
                        onChange={(e) => setCouponCodeInput(e.target.value)}
                        style={{
                          flex: 1,
                          padding: '0.65rem 0.85rem',
                          fontSize: '0.86rem',
                          border: '1px solid var(--border-medium)',
                          borderRadius: '8px',
                          textTransform: 'uppercase',
                          outline: 'none'
                        }}
                      />
                      <button type="submit" className="btn btn-secondary btn-sm" style={{ padding: '0.65rem 1rem' }}>
                        Apply
                      </button>
                    </form>
                    <span
                      style={{
                        display: 'block',
                        fontSize: '0.72rem',
                        color: 'var(--color-muted-gray)',
                        marginTop: '4px'
                      }}
                    >
                      Use code <strong>VELORA10</strong> for 10% off
                    </span>
                  </div>
                )}
              </div>

              {/* Checkout CTA */}
              <Link
                to="/checkout"
                className="btn btn-primary btn-lg"
                style={{
                  width: '100%',
                  padding: '1rem',
                  fontSize: '0.98rem'
                }}
              >
                Proceed to Checkout <ArrowRight size={18} />
              </Link>

              {/* Secure Checkout Badges */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  marginTop: '1.25rem',
                  fontSize: '0.78rem',
                  color: 'var(--color-muted-gray)'
                }}
              >
                <ShieldCheck size={16} style={{ color: 'var(--color-sage-dark)' }} />
                <span>256-Bit SSL Encrypted & Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .cart-layout-grid {
            grid-template-columns: 1fr !important;
          }
          .cart-items-col, .cart-summary-col {
            grid-column: span 12 !important;
          }
        }
        @media (max-width: 580px) {
          .cart-item-row {
            grid-template-columns: 80px 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
