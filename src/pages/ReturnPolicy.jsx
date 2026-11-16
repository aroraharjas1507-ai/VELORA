import React from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, Truck, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function ReturnPolicy() {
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
        <span className="section-label">ASSURANCE & CARE</span>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2rem, 4vw, 2.8rem)',
            fontWeight: 500,
            color: 'var(--color-charcoal)',
            marginBottom: '1rem'
          }}
        >
          Return & Refund Policy
        </h1>
        <p style={{ fontSize: '0.86rem', color: 'var(--color-muted-gray)', marginBottom: '2.5rem' }}>
          Mindful, frictionless returns designed to give you peace of mind with every discovery.
        </p>

        {/* 3 Step Process Box */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.25rem',
            padding: '1.75rem',
            backgroundColor: 'var(--color-cream-light)',
            borderRadius: '16px',
            marginBottom: '2.5rem',
            border: '1px solid var(--border-subtle)'
          }}
          className="returns-steps-grid"
        >
          <div>
            <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--color-sage-dark)' }}>
              STEP 01
            </span>
            <h4 style={{ fontSize: '1rem', marginTop: '4px', marginBottom: '4px' }}>15-Day Window</h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--color-muted-gray)', margin: 0 }}>
              Initiate a return online from your Orders page or by contacting concierge within 15 days.
            </p>
          </div>

          <div>
            <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--color-sage-dark)' }}>
              STEP 02
            </span>
            <h4 style={{ fontSize: '1rem', marginTop: '4px', marginBottom: '4px' }}>Doorstep Pickup</h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--color-muted-gray)', margin: 0 }}>
              Our delivery partner will collect the boxed parcel directly from your home free of charge.
            </p>
          </div>

          <div>
            <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--color-sage-dark)' }}>
              STEP 03
            </span>
            <h4 style={{ fontSize: '1rem', marginTop: '4px', marginBottom: '4px' }}>Fast Refund</h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--color-muted-gray)', margin: 0 }}>
              Upon receipt and quality check, the full amount is credited to your original payment method in 48 hours.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', lineHeight: 1.7, color: 'var(--color-charcoal-light)' }}>
          <section>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
              Conditions for Return
            </h3>
            <p>
              To ensure hygiene and craft preservation, items must be in unused, unwashed condition
              with all original product tags, dust bags, and boxes intact. Fragrances, cosmetics, and
              skincare products must remain sealed with tamper-evident stickers unbroken.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
              Damaged or Defective Items
            </h3>
            <p>
              In the rare event an item reaches you damaged during transit, please notify our
              concierge team at <strong>concierge@velora.in</strong> within 48 hours with a photograph
              of the item and outer carton. An immediate replacement will be dispatched with top priority.
            </p>
          </section>
        </div>

        <div style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-subtle)' }}>
          <Link to="/" className="btn btn-secondary btn-sm">
            ← Return to Homepage
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 680px) {
          .returns-steps-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
