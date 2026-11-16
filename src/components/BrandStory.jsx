import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Feather, HeartHandshake, Leaf, Sparkles } from 'lucide-react';

export default function BrandStory() {
  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--color-cream)' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '4rem 3rem',
            alignItems: 'center'
          }}
          className="story-grid"
        >
          {/* Left Dual Imagery Composition */}
          <div
            style={{
              gridColumn: 'span 6',
              position: 'relative'
            }}
            className="story-images-col"
          >
            <div
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                aspectRatio: '4/5',
                width: '85%',
                boxShadow: '0 20px 40px rgba(37, 40, 32, 0.12)'
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80"
                alt="VELORA Textile Craftsmanship"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Overlapping smaller secondary photo */}
            <div
              style={{
                position: 'absolute',
                bottom: '-25px',
                right: '0',
                width: '55%',
                aspectRatio: '1/1',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '6px solid var(--color-cream)',
                boxShadow: '0 16px 36px rgba(37, 40, 32, 0.16)'
              }}
              className="story-sub-image"
            >
              <img
                src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80"
                alt="Handcrafted ceramics"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>

          {/* Right Text Column */}
          <div
            style={{
              gridColumn: 'span 6'
            }}
            className="story-text-col"
          >
            <span className="section-label">THE VELORA PROMISE</span>

            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.1rem, 4vw, 3.2rem)',
                fontWeight: 500,
                lineHeight: 1.15,
                color: 'var(--color-charcoal)',
                marginBottom: '1.5rem',
                letterSpacing: '-0.02em'
              }}
            >
              More Than Just <span style={{ fontStyle: 'italic' }}>Shopping.</span>
            </h2>

            <p
              style={{
                fontSize: '1.1rem',
                color: 'var(--color-charcoal-light)',
                lineHeight: 1.75,
                marginBottom: '2rem'
              }}
            >
              At VELORA, we believe the little things make life beautiful. From everyday essentials to
              thoughtful discoveries, we bring together products you'll love and experiences you'll
              remember.
            </p>

            {/* Feature Bullets */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1.5rem',
                marginBottom: '2.5rem'
              }}
              className="story-features-grid"
            >
              <div style={{ display: 'flex', gap: '12px' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-soft-sage)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-sage-dark)',
                    flexShrink: 0
                  }}
                >
                  <Leaf size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.92rem', marginBottom: '3px' }}>Conscious Sourcing</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-muted-gray)' }}>
                    Organic fibers and non-toxic botanical formulations.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-soft-sage)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-sage-dark)',
                    flexShrink: 0
                  }}
                >
                  <Feather size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.92rem', marginBottom: '3px' }}>Timeless Aesthetics</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-muted-gray)' }}>
                    Designed to outlive fleeting seasonal micro-trends.
                  </p>
                </div>
              </div>
            </div>

            <Link to="/about" className="btn btn-primary btn-lg">
              Discover Our Story <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .story-images-col {
            grid-column: span 12 !important;
            margin-bottom: 2rem;
          }
          .story-text-col {
            grid-column: span 12 !important;
          }
          .story-sub-image {
            display: none !important;
          }
          .story-images-col > div {
            width: 100% !important;
          }
        }
        @media (max-width: 540px) {
          .story-features-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
