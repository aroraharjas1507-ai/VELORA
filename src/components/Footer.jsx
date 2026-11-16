import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Instagram,
  Twitter,
  Youtube,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { toast } from '../store/toastStore';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }
    setSubscribed(true);
    toast.success('Thank you for subscribing to VELORA edit!');
    setEmail('');
  };

  return (
    <footer
      style={{
        backgroundColor: 'var(--color-charcoal)',
        color: 'var(--color-cream)',
        paddingTop: '5rem',
        paddingBottom: '2.5rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <div className="container">
        {/* Value Propositions / Assurance Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '2rem',
            paddingBottom: '4rem',
            marginBottom: '4rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-sage)',
                flexShrink: 0
              }}
            >
              <Truck size={20} />
            </div>
            <div>
              <h5 style={{ color: '#FFFFFF', fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                Complimentary Shipping
              </h5>
              <p style={{ color: 'var(--color-muted-light)', fontSize: '0.82rem', lineHeight: 1.5 }}>
                Free standard carbon-neutral delivery on all orders above ₹999 across India.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-sage)',
                flexShrink: 0
              }}
            >
              <RotateCcw size={20} />
            </div>
            <div>
              <h5 style={{ color: '#FFFFFF', fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                Mindful Returns
              </h5>
              <p style={{ color: 'var(--color-muted-light)', fontSize: '0.82rem', lineHeight: 1.5 }}>
                15-day complimentary home pickup with zero questions asked.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-sage)',
                flexShrink: 0
              }}
            >
              <ShieldCheck size={20} />
            </div>
            <div>
              <h5 style={{ color: '#FFFFFF', fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                Artisanal Integrity
              </h5>
              <p style={{ color: 'var(--color-muted-light)', fontSize: '0.82rem', lineHeight: 1.5 }}>
                Ethically sourced materials, verified craftsmanship, and authentic warranties.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-sage)',
                flexShrink: 0
              }}
            >
              <Sparkles size={20} />
            </div>
            <div>
              <h5 style={{ color: '#FFFFFF', fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                Dedicated Concierge
              </h5>
              <p style={{ color: 'var(--color-muted-light)', fontSize: '0.82rem', lineHeight: 1.5 }}>
                Personalized customer support available 7 days a week via chat and email.
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Links Columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '3rem 2rem',
            paddingBottom: '4rem'
          }}
          className="footer-grid"
        >
          {/* Brand Col */}
          <div style={{ gridColumn: 'span 4' }} className="footer-brand-col">
            <Link
              to="/"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
                display: 'inline-block',
                marginBottom: '1.25rem'
              }}
            >
              VELORA
            </Link>
            <p
              style={{
                color: 'var(--color-muted-light)',
                fontSize: '0.9rem',
                lineHeight: 1.7,
                marginBottom: '1.5rem',
                maxWidth: '320px'
              }}
            >
              Everything you love, in one thoughtfully curated space. Elevating daily living through
              tactile materials, timeless aesthetics, and conscious design.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-cream)',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-sage)')}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)')
                }
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-cream)',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-sage)')}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)')
                }
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-cream)',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-sage)')}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)')
                }
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Shop Collections */}
          <div style={{ gridColumn: 'span 2' }} className="footer-links-col">
            <h4
              style={{
                color: '#FFFFFF',
                fontSize: '0.85rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '1.25rem',
                fontWeight: 600
              }}
            >
              Collections
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <li>
                <Link
                  to="/category/fashion"
                  style={{ color: 'var(--color-muted-light)', fontSize: '0.88rem' }}
                >
                  Fashion & Linen
                </Link>
              </li>
              <li>
                <Link
                  to="/category/beauty"
                  style={{ color: 'var(--color-muted-light)', fontSize: '0.88rem' }}
                >
                  Beauty & Botanicals
                </Link>
              </li>
              <li>
                <Link
                  to="/category/electronics"
                  style={{ color: 'var(--color-muted-light)', fontSize: '0.88rem' }}
                >
                  Living Electronics
                </Link>
              </li>
              <li>
                <Link
                  to="/category/home-living"
                  style={{ color: 'var(--color-muted-light)', fontSize: '0.88rem' }}
                >
                  Home & Living
                </Link>
              </li>
              <li>
                <Link
                  to="/category/accessories"
                  style={{ color: 'var(--color-muted-light)', fontSize: '0.88rem' }}
                >
                  Artisanal Accessories
                </Link>
              </li>
              <li>
                <Link
                  to="/category/stationery"
                  style={{ color: 'var(--color-muted-light)', fontSize: '0.88rem' }}
                >
                  Studio Stationery
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?filter=new"
                  style={{ color: 'var(--color-sage)', fontSize: '0.88rem', fontWeight: 600 }}
                >
                  New Arrivals ✨
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div style={{ gridColumn: 'span 3' }} className="footer-links-col">
            <h4
              style={{
                color: '#FFFFFF',
                fontSize: '0.85rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '1.25rem',
                fontWeight: 600
              }}
            >
              Customer Care
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <li>
                <Link to="/contact" style={{ color: 'var(--color-muted-light)', fontSize: '0.88rem' }}>
                  Contact Concierge
                </Link>
              </li>
              <li>
                <Link to="/orders" style={{ color: 'var(--color-muted-light)', fontSize: '0.88rem' }}>
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/returns" style={{ color: 'var(--color-muted-light)', fontSize: '0.88rem' }}>
                  Shipping & Return Policy
                </Link>
              </li>
              <li>
                <Link to="/contact" style={{ color: 'var(--color-muted-light)', fontSize: '0.88rem' }}>
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <span
                  style={{
                    color: 'var(--color-cream)',
                    fontSize: '0.84rem',
                    display: 'block',
                    marginTop: '0.5rem'
                  }}
                >
                  concierge@velora.in
                </span>
                <span style={{ color: 'var(--color-muted-light)', fontSize: '0.8rem' }}>
                  +91 (800) 180-8900 (Mon–Sat 9am–7pm)
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div style={{ gridColumn: 'span 3' }} className="footer-links-col">
            <h4
              style={{
                color: '#FFFFFF',
                fontSize: '0.85rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '1.25rem',
                fontWeight: 600
              }}
            >
              Stay Inspired
            </h4>
            <p
              style={{
                color: 'var(--color-muted-light)',
                fontSize: '0.85rem',
                lineHeight: 1.6,
                marginBottom: '1rem'
              }}
            >
              Receive early access to seasonal capsule drops, private editorial sales, and stories of craft.
            </p>

            {subscribed ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: 'rgba(138, 154, 123, 0.15)',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  color: 'var(--color-soft-sage)',
                  fontSize: '0.84rem'
                }}
              >
                <CheckCircle2 size={16} />
                <span>You are subscribed to the VELORA Edit.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ position: 'relative' }}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: '100%',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    color: '#FFFFFF',
                    padding: '0.75rem 2.8rem 0.75rem 1rem',
                    borderRadius: '8px',
                    fontSize: '0.88rem',
                    outline: 'none'
                  }}
                />
                <button
                  type="submit"
                  aria-label="Submit newsletter subscription"
                  style={{
                    position: 'absolute',
                    right: '8px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '32px',
                    height: '32px',
                    borderRadius: '6px',
                    backgroundColor: 'var(--color-sage)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background-color 0.2s'
                  }}
                >
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
            <span
              style={{
                display: 'block',
                marginTop: '0.6rem',
                fontSize: '0.72rem',
                color: 'var(--color-muted-light)'
              }}
            >
              By subscribing you agree to our Privacy Policy. Unsubscribe anytime.
            </span>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div
          style={{
            paddingTop: '2rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.8rem',
            color: 'var(--color-muted-light)'
          }}
        >
          <div>
            © {new Date().getFullYear()} VELORA Lifestyle Private Limited. All rights reserved.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <Link to="/privacy" style={{ color: 'var(--color-muted-light)' }}>
              Privacy Policy
            </Link>
            <Link to="/terms" style={{ color: 'var(--color-muted-light)' }}>
              Terms of Service
            </Link>
            <Link to="/returns" style={{ color: 'var(--color-muted-light)' }}>
              Return Policy
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .footer-brand-col {
            grid-column: span 12 !important;
            margin-bottom: 1rem;
          }
          .footer-links-col {
            grid-column: span 4 !important;
          }
        }
        @media (max-width: 640px) {
          .footer-links-col {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </footer>
  );
}
