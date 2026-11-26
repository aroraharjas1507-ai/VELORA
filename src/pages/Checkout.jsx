import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  CreditCard,
  QrCode,
  Truck,
  ShieldCheck,
  Lock,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  AlertCircle
} from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { toast } from '../store/toastStore';
import { formatPrice } from '../utils/formatPrice';
import ProductMedia from '../components/ProductMedia';

export default function Checkout() {
  const navigate = useNavigate();
  const {
    items,
    deliveryMethod,
    setDeliveryMethod,
    coupon,
    getSubtotal,
    getDiscountAmount,
    getShippingFee,
    getGrandTotal,
    clearCart
  } = useCartStore();

  const { user, addOrder } = useAuthStore();

  // If cart is empty, redirect to cart or shop
  if (items.length === 0) {
    navigate('/cart');
  }

  // Form states
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    street: user?.addresses?.[0]?.street || '',
    city: user?.addresses?.[0]?.city || '',
    state: user?.addresses?.[0]?.state || 'Karnataka',
    pincode: user?.addresses?.[0]?.pincode || '',
    landmark: '',
    paymentMethod: 'upi', // 'upi' | 'card' | 'cod'
    // Card inputs
    cardNumber: '',
    cardName: user?.name || '',
    cardExpiry: '',
    cardCvv: '',
    // UPI input
    upiId: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = getSubtotal();
  const discount = getDiscountAmount();
  const shipping = getShippingFee();
  const grandTotal = getGrandTotal();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required';
    if (!formData.email.trim() || !formData.email.includes('@'))
      errs.email = 'Valid email is required';
    if (!formData.phone.trim() || formData.phone.length < 10)
      errs.phone = 'Valid 10-digit phone number is required';
    if (!formData.street.trim()) errs.street = 'Street address is required';
    if (!formData.city.trim()) errs.city = 'City is required';
    if (!formData.pincode.trim() || !/^\d{6}$/.test(formData.pincode.trim()))
      errs.pincode = 'Valid 6-digit Indian PIN code is required';

    if (formData.paymentMethod === 'card') {
      if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, '').length < 16)
        errs.cardNumber = 'Enter valid 16-digit card number';
      if (!formData.cardExpiry || !/^\d{2}\/\d{2}$/.test(formData.cardExpiry))
        errs.cardExpiry = 'Format MM/YY required';
      if (!formData.cardCvv || formData.cardCvv.length < 3)
        errs.cardCvv = 'Enter 3-digit CVV';
    }

    if (formData.paymentMethod === 'upi') {
      if (!formData.upiId.trim() || !formData.upiId.includes('@'))
        errs.upiId = 'Enter a valid UPI ID (e.g. mobile@upi or name@okhdfcbank)';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error('Missing details', 'Please fill in all required checkout fields.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      // Create new order record
      const orderId = 'VEL-' + Math.floor(100000 + Math.random() * 900000);
      const newOrder = {
        id: orderId,
        date: new Date().toISOString(),
        status: 'Confirmed',
        items: items.map((i) => ({
          id: i.product.id,
          name: i.product.name,
          price: i.product.price,
          quantity: i.quantity,
          image: i.product.images?.[0] || i.product.image
        })),
        subtotal,
        discount,
        shipping,
        total: grandTotal,
        paymentMethod:
          formData.paymentMethod === 'upi'
            ? `UPI (${formData.upiId})`
            : formData.paymentMethod === 'card'
            ? `Card (ending in ${formData.cardNumber.slice(-4)})`
            : 'Cash on Delivery',
        deliveryMethod,
        customer: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone
        },
        deliveryAddress: {
          name: formData.fullName,
          street: formData.street,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
          landmark: formData.landmark
        }
      };

      addOrder(newOrder);
      clearCart();
      setIsSubmitting(false);
      navigate(`/order-success/${orderId}`);
    }, 1200);
  };

  const indianStates = [
    'Andhra Pradesh', 'Assam', 'Bihar', 'Delhi NCR', 'Goa', 'Gujarat', 'Haryana',
    'Himachal Pradesh', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra',
    'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'
  ];

  return (
    <div style={{ backgroundColor: 'var(--color-cream)', minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* Header */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          padding: '2rem 0',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Link
              to="/cart"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.88rem',
                color: 'var(--color-charcoal)',
                fontWeight: 600
              }}
            >
              <ChevronLeft size={18} /> Back to Bag
            </Link>

            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.4rem',
                letterSpacing: '0.1em',
                fontWeight: 600
              }}
            >
              VELORA
            </span>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.8rem',
                color: 'var(--color-sage-dark)'
              }}
            >
              <Lock size={15} /> Secure Checkout
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ marginTop: '2.5rem' }}>
        <form onSubmit={handleSubmitOrder}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              gap: '2.5rem',
              alignItems: 'start'
            }}
            className="checkout-grid"
          >
            {/* Left Column: Form Details (Span 7) */}
            <div
              style={{ gridColumn: 'span 7', display: 'flex', flexDirection: 'column', gap: '2rem' }}
              className="checkout-form-col"
            >
              {/* Section 1: Customer Contact */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  padding: '2rem',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: '0 2px 8px rgba(37, 40, 32, 0.04)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
                  <span
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-charcoal)',
                      color: '#FFFFFF',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    1
                  </span>
                  <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)' }}>
                    Customer Information
                  </h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="e.g. Aria Sharma"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                    {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="aria@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="form-input"
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>

                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="9876543210"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="form-input"
                      />
                      {errors.phone && <span className="form-error">{errors.phone}</span>}
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2: Shipping Address */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  padding: '2rem',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: '0 2px 8px rgba(37, 40, 32, 0.04)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
                  <span
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-charcoal)',
                      color: '#FFFFFF',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    2
                  </span>
                  <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)' }}>
                    Shipping Address
                  </h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Street Address / House No. *</label>
                    <input
                      type="text"
                      name="street"
                      placeholder="e.g. Flat 402, Magnolia Court, Indiranagar"
                      value={formData.street}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                    {errors.street && <span className="form-error">{errors.street}</span>}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">City *</label>
                      <input
                        type="text"
                        name="city"
                        placeholder="e.g. Bengaluru"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="form-input"
                      />
                      {errors.city && <span className="form-error">{errors.city}</span>}
                    </div>

                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">PIN Code *</label>
                      <input
                        type="text"
                        name="pincode"
                        maxLength={6}
                        placeholder="560038"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        className="form-input"
                      />
                      {errors.pincode && <span className="form-error">{errors.pincode}</span>}
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">State</label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="form-select"
                      >
                        {indianStates.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Landmark (Optional)</label>
                      <input
                        type="text"
                        name="landmark"
                        placeholder="Near Metro Station"
                        value={formData.landmark}
                        onChange={handleInputChange}
                        className="form-input"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Delivery Speed */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  padding: '2rem',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: '0 2px 8px rgba(37, 40, 32, 0.04)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
                  <span
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-charcoal)',
                      color: '#FFFFFF',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    3
                  </span>
                  <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)' }}>
                    Delivery Speed
                  </h3>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <label
                    onClick={() => setDeliveryMethod('standard')}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '1rem',
                      borderRadius: '12px',
                      border:
                        deliveryMethod === 'standard'
                          ? '2px solid var(--color-sage-dark)'
                          : '1px solid var(--border-medium)',
                      backgroundColor:
                        deliveryMethod === 'standard' ? 'var(--color-soft-sage-light)' : '#FFFFFF',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <strong style={{ fontSize: '0.92rem' }}>Standard Delivery</strong>
                      <span style={{ fontWeight: 700, color: 'var(--color-sage-dark)' }}>
                        {subtotal >= 999 ? 'FREE' : '₹99'}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.78rem', color: 'var(--color-muted-gray)' }}>
                      Estimated in 3-5 business days
                    </span>
                  </label>

                  <label
                    onClick={() => setDeliveryMethod('express')}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '1rem',
                      borderRadius: '12px',
                      border:
                        deliveryMethod === 'express'
                          ? '2px solid var(--color-sage-dark)'
                          : '1px solid var(--border-medium)',
                      backgroundColor:
                        deliveryMethod === 'express' ? 'var(--color-soft-sage-light)' : '#FFFFFF',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <strong style={{ fontSize: '0.92rem' }}>Express Delivery</strong>
                      <span style={{ fontWeight: 700 }}>₹149</span>
                    </div>
                    <span style={{ fontSize: '0.78rem', color: 'var(--color-muted-gray)' }}>
                      Priority dispatched in 1-2 business days
                    </span>
                  </label>
                </div>
              </div>

              {/* Section 4: Payment Method */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  padding: '2rem',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: '0 2px 8px rgba(37, 40, 32, 0.04)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
                  <span
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-charcoal)',
                      color: '#FFFFFF',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    4
                  </span>
                  <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)' }}>
                    Payment Method
                  </h3>
                </div>

                {/* Tabs for Payment Selection */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '8px',
                    marginBottom: '1.5rem'
                  }}
                >
                  {[
                    { id: 'upi', label: 'UPI / QR', icon: QrCode },
                    { id: 'card', label: 'Debit / Card', icon: CreditCard },
                    { id: 'cod', label: 'Cash on Delivery', icon: Truck }
                  ].map((tab) => {
                    const isSelected = formData.paymentMethod === tab.id;
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() =>
                          setFormData((p) => ({ ...p, paymentMethod: tab.id }))
                        }
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '12px 8px',
                          borderRadius: '10px',
                          border: isSelected
                            ? '2px solid var(--color-charcoal)'
                            : '1px solid var(--border-medium)',
                          backgroundColor: isSelected ? 'var(--color-cream)' : '#FFFFFF',
                          fontWeight: 600,
                          fontSize: '0.84rem'
                        }}
                      >
                        <Icon size={20} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* UPI Panel */}
                {formData.paymentMethod === 'upi' && (
                  <div
                    style={{
                      backgroundColor: 'var(--color-cream-light)',
                      padding: '1.25rem',
                      borderRadius: '12px',
                      border: '1px solid var(--border-subtle)'
                    }}
                  >
                    <label className="form-label">Enter UPI ID / VPA *</label>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                      <input
                        type="text"
                        name="upiId"
                        placeholder="yourname@oksbi or 9876543210@paytm"
                        value={formData.upiId}
                        onChange={handleInputChange}
                        className="form-input"
                      />
                    </div>
                    {errors.upiId && <span className="form-error">{errors.upiId}</span>}
                    <span
                      style={{
                        display: 'block',
                        fontSize: '0.74rem',
                        color: 'var(--color-muted-gray)',
                        marginTop: '6px'
                      }}
                    >
                      A simulated payment approval request will be sent to your UPI app.
                    </span>
                  </div>
                )}

                {/* Card Panel */}
                {formData.paymentMethod === 'card' && (
                  <div
                    style={{
                      backgroundColor: 'var(--color-cream-light)',
                      padding: '1.5rem',
                      borderRadius: '12px',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem'
                    }}
                  >
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Card Number *</label>
                      <input
                        type="text"
                        name="cardNumber"
                        maxLength={19}
                        placeholder="4532 •••• •••• 8921"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        className="form-input"
                      />
                      {errors.cardNumber && <span className="form-error">{errors.cardNumber}</span>}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">Expiry (MM/YY) *</label>
                        <input
                          type="text"
                          name="cardExpiry"
                          maxLength={5}
                          placeholder="08/28"
                          value={formData.cardExpiry}
                          onChange={handleInputChange}
                          className="form-input"
                        />
                        {errors.cardExpiry && (
                          <span className="form-error">{errors.cardExpiry}</span>
                        )}
                      </div>

                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">CVV *</label>
                        <input
                          type="password"
                          name="cardCvv"
                          maxLength={4}
                          placeholder="•••"
                          value={formData.cardCvv}
                          onChange={handleInputChange}
                          className="form-input"
                        />
                        {errors.cardCvv && <span className="form-error">{errors.cardCvv}</span>}
                      </div>
                    </div>
                  </div>
                )}

                {/* COD Panel */}
                {formData.paymentMethod === 'cod' && (
                  <div
                    style={{
                      backgroundColor: 'var(--color-soft-sage-light)',
                      padding: '1.25rem',
                      borderRadius: '12px',
                      border: '1px solid var(--color-soft-sage)'
                    }}
                  >
                    <strong style={{ fontSize: '0.92rem', display: 'block', marginBottom: '4px' }}>
                      Cash on Delivery Available
                    </strong>
                    <p style={{ fontSize: '0.82rem', color: 'var(--color-charcoal-light)', margin: 0 }}>
                      You can pay via Cash, UPI QR code, or Card at your doorstep upon parcel arrival.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Order Summary (Span 5) */}
            <div style={{ gridColumn: 'span 5' }} className="checkout-summary-col">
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
                    marginBottom: '1.25rem',
                    paddingBottom: '0.75rem',
                    borderBottom: '1px solid var(--border-subtle)'
                  }}
                >
                  Order Summary ({items.length} items)
                </h3>

                {/* Items List */}
                <div
                  style={{
                    maxHeight: '260px',
                    overflowY: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    marginBottom: '1.5rem',
                    paddingRight: '6px'
                  }}
                >
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        paddingBottom: '10px',
                        borderBottom: '1px solid var(--border-subtle)'
                      }}
                    >
                      <div
                        style={{
                          width: '46px',
                          height: '56px',
                          borderRadius: '6px',
                          overflow: 'hidden',
                          backgroundColor: '#F3EFE7',
                          flexShrink: 0
                        }}
                      >
                        <ProductMedia product={item.product} alt={item.product.name} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h4
                          style={{
                            fontSize: '0.86rem',
                            fontWeight: 600,
                            lineHeight: 1.3,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}
                        >
                          {item.product.name}
                        </h4>
                        <span style={{ fontSize: '0.78rem', color: 'var(--color-muted-gray)' }}>
                          Qty: {item.quantity} × {formatPrice(item.product.price)}
                        </span>
                      </div>
                      <span style={{ fontSize: '0.92rem', fontWeight: 600 }}>
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Pricing Summary */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                    fontSize: '0.9rem',
                    marginBottom: '1.5rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--color-charcoal-light)' }}>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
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
                      <span>Discount ({coupon?.code})</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--color-charcoal-light)' }}>
                      Shipping ({deliveryMethod === 'express' ? 'Express' : 'Standard'})
                    </span>
                    <span>
                      {shipping === 0 ? (
                        <strong style={{ color: 'var(--color-sage-dark)' }}>FREE</strong>
                      ) : (
                        formatPrice(shipping)
                      )}
                    </span>
                  </div>
                </div>

                {/* Grand Total */}
                <div
                  style={{
                    paddingTop: '1rem',
                    borderTop: '1.5px solid var(--border-medium)',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    marginBottom: '1.75rem'
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.15rem',
                      fontWeight: 600
                    }}
                  >
                    Total Payable
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.85rem',
                      fontWeight: 700
                    }}
                  >
                    {formatPrice(grandTotal)}
                  </span>
                </div>

                {/* Place Order CTA Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-lg"
                  style={{
                    width: '100%',
                    padding: '1.1rem',
                    fontSize: '1rem',
                    fontWeight: 700
                  }}
                >
                  {isSubmitting ? (
                    'Processing Order...'
                  ) : (
                    <>
                      Place Order • {formatPrice(grandTotal)} <ArrowRight size={18} />
                    </>
                  )}
                </button>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    marginTop: '1rem',
                    fontSize: '0.75rem',
                    color: 'var(--color-muted-gray)'
                  }}
                >
                  <ShieldCheck size={14} style={{ color: 'var(--color-sage-dark)' }} />
                  <span>Simulated safe transaction. No real funds charged.</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .checkout-grid {
            grid-template-columns: 1fr !important;
          }
          .checkout-form-col, .checkout-summary-col {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </div>
  );
}
