import React from 'react';
import { Link } from 'react-router-dom';

export default function TermsAndConditions() {
  return (
    <div style={{ backgroundColor: 'var(--color-cream)', minHeight: '100vh', padding: '4rem 1.5rem 6rem 1.5rem' }}>
      <div
        style={{
          maxWidth: '820px',
          margin: '0 auto',
          backgroundColor: '#FFFFFF',
          borderRadius: '24px',
          padding: 'clamp(2rem, 5vw, 4rem)',
          border: '1px solid var(--border-subtle)',
          boxShadow: '0 8px 30px rgba(37, 40, 32, 0.05)'
        }}
      >
        <span className="section-label">TERMS OF SERVICE</span>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2rem, 4vw, 2.8rem)',
            fontWeight: 500,
            color: 'var(--color-charcoal)',
            marginBottom: '1rem'
          }}
        >
          Terms & Conditions
        </h1>
        <p style={{ fontSize: '0.86rem', color: 'var(--color-muted-gray)', marginBottom: '2.5rem' }}>
          Effective Date: November 2026 • Governed under the laws of the Republic of India.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', lineHeight: 1.7, color: 'var(--color-charcoal-light)' }}>
          <section>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
              1. Acceptance of Terms
            </h3>
            <p>
              By accessing and shopping via velora.in, you agree to be bound by these Terms and
              Conditions. If you do not agree to all provisions contained herein, you should cease use
              of this platform immediately.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
              2. Product Descriptions & Photography
            </h3>
            <p>
              We strive to represent colors, natural textile textures, and finishes with utmost
              fidelity. However, given that many items feature organic linen slubs, raw vegetable-tanned
              leathers, and hand-thrown ceramics, minor natural variations in grain and shade are
              celebrated hallmarks of authenticity.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
              3. Pricing & Currency
            </h3>
            <p>
              All prices shown on the website are displayed in Indian Rupees (₹ INR) and include all
              applicable Goods and Services Tax (GST) unless explicitly indicated otherwise.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
              4. Order Cancellation & Changes
            </h3>
            <p>
              Orders may be cancelled free of charge prior to physical courier dispatch from our
              Bengaluru fulfillment hub. Once an order is en route, you may initiate a complimentary
              15-day return upon arrival.
            </p>
          </section>
        </div>

        <div style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-subtle)' }}>
          <Link to="/" className="btn btn-secondary btn-sm">
            ← Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
