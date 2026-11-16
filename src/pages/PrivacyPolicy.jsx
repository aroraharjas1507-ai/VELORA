import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export default function PrivacyPolicy() {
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
        <span className="section-label">LEGAL & TRUST</span>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2rem, 4vw, 2.8rem)',
            fontWeight: 500,
            color: 'var(--color-charcoal)',
            marginBottom: '1rem'
          }}
        >
          Privacy Policy
        </h1>
        <p style={{ fontSize: '0.86rem', color: 'var(--color-muted-gray)', marginBottom: '2.5rem' }}>
          Last updated: November 2026 • Effective immediately across all VELORA platforms.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', lineHeight: 1.7, color: 'var(--color-charcoal-light)' }}>
          <section>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
              1. Our Commitment to Your Privacy
            </h3>
            <p>
              At VELORA Lifestyle Private Limited, your privacy is treated with the same mindful
              reverence as our curated products. We believe transparency builds enduring trust. This
              Privacy Policy explains what information we gather when you browse or make purchases
              through velora.in, and how we protect and honor that data.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
              2. Information We Collect
            </h3>
            <p>
              When you purchase or create an account, we collect necessary contact information (name,
              email address, contact number) and physical delivery addresses to fulfill your parcel
              orders. We do not store full payment card details or netbanking credentials on our
              servers; payment verification is performed through secure, PCI-DSS compliant gateways.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
              3. Data Usage & Zero Sale Pledge
            </h3>
            <p>
              We <strong>never sell, trade, or rent</strong> your personal identifiable data to data
              brokers or external advertising syndicates. Your email address is strictly used for
              order fulfillment notifications, essential account alerts, and our opt-in VELORA Edit
              newsletter.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
              4. Cookies & Preferences
            </h3>
            <p>
              We utilize essential local cookies and session tokens to preserve your shopping bag
              contents, remember your wishlist, and maintain safe authentication across device visits.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
              5. Contacting the Privacy Officer
            </h3>
            <p>
              If you have any questions or wish to exercise your data rights, please contact our
              privacy concierge team at <strong>privacy@velora.in</strong>.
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
