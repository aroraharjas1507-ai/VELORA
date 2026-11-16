import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section
      style={{
        backgroundColor: 'var(--color-soft-sage)',
        overflow: 'hidden',
        position: 'relative'
      }}
      className="section-padding"
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '3rem',
            alignItems: 'center',
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(37, 40, 32, 0.08)',
            border: '1px solid rgba(37, 40, 32, 0.06)'
          }}
          className="promo-grid"
        >
          {/* Left Text */}
          <div
            style={{
              gridColumn: 'span 7',
              padding: 'clamp(2rem, 5vw, 4.5rem)'
            }}
            className="promo-text-col"
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '0.35rem 0.85rem',
                borderRadius: '9999px',
                backgroundColor: 'var(--color-soft-sage)',
                color: 'var(--color-sage-dark)',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '1.25rem'
              }}
            >
              <Sparkles size={14} />
              THE VELORA PHILOSOPHY
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                fontWeight: 500,
                lineHeight: 1.15,
                color: 'var(--color-charcoal)',
                marginBottom: '1.25rem'
              }}
            >
              Little Things. <span style={{ fontStyle: 'italic', fontWeight: 400 }}>Big Joy.</span>
            </h2>

            <p
              style={{
                fontSize: '1.08rem',
                color: 'var(--color-charcoal-light)',
                lineHeight: 1.7,
                marginBottom: '2rem',
                maxWidth: '520px'
              }}
            >
              Discover thoughtfully selected pieces that bring more beauty into your everyday. From
              morning coffee rituals with hand-thrown ceramics to unwinding with organic linen and
              botanical oils.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/shop" className="btn btn-primary btn-lg">
                Explore the Collection <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn btn-secondary btn-lg">
                Read Our Story
              </Link>
            </div>
          </div>

          {/* Right Imagery */}
          <div
            style={{
              gridColumn: 'span 5',
              height: '100%',
              minHeight: '380px',
              position: 'relative'
            }}
            className="promo-image-col"
          >
            <img
              src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80"
              alt="Curated Lifestyle Essentials"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to right, rgba(0,0,0,0.1), transparent)'
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .promo-text-col {
            grid-column: span 12 !important;
            text-align: center;
          }
          .promo-text-col p {
            margin-left: auto;
            margin-right: auto;
          }
          .promo-text-col > div {
            justify-content: center;
          }
          .promo-image-col {
            grid-column: span 12 !important;
            height: 300px !important;
          }
        }
      `}</style>
    </section>
  );
}
