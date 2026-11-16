import React from 'react';
import { Star, CheckCircle, Quote } from 'lucide-react';
import { reviews } from '../data/reviews';

export default function ReviewsSection() {
  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--color-cream-light)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">Real Experiences</span>
          <h2 className="section-title">Love Notes from Our Customers</h2>
          <p className="section-subtitle">
            Authentic reflections from people who have brought VELORA into their daily rituals.
          </p>
        </div>

        {/* Reviews Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.75rem'
          }}
          className="reviews-grid"
        >
          {reviews.map((rev) => (
            <div
              key={rev.id}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '2rem 1.75rem',
                border: '1px solid var(--border-subtle)',
                boxShadow: '0 4px 16px -2px rgba(37, 40, 32, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
            >
              {/* Subtle decorative quote */}
              <div
                style={{
                  position: 'absolute',
                  top: '1.75rem',
                  right: '1.75rem',
                  color: 'var(--color-soft-sage)',
                  opacity: 0.7
                }}
              >
                <Quote size={28} />
              </div>

              <div>
                {/* Rating Stars */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '3px', marginBottom: '1rem' }}>
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={15} fill="#C8795B" stroke="#C8795B" />
                  ))}
                </div>

                {/* Review Title & Content */}
                <h4
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.15rem',
                    fontWeight: 600,
                    lineHeight: 1.3,
                    color: 'var(--color-charcoal)',
                    marginBottom: '0.75rem'
                  }}
                >
                  "{rev.title}"
                </h4>

                <p
                  style={{
                    fontSize: '0.88rem',
                    color: 'var(--color-charcoal-light)',
                    lineHeight: 1.65,
                    marginBottom: '1.5rem'
                  }}
                >
                  {rev.content}
                </p>
              </div>

              {/* Customer Info Footer */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid var(--border-subtle)'
                }}
              >
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    flexShrink: 0
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span
                      style={{
                        fontWeight: 600,
                        fontSize: '0.88rem',
                        color: 'var(--color-charcoal)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {rev.name}
                    </span>
                    {rev.verified && (
                      <CheckCircle
                        size={14}
                        style={{ color: 'var(--color-sage-dark)', flexShrink: 0 }}
                      />
                    )}
                  </div>
                  <span
                    style={{
                      display: 'block',
                      fontSize: '0.75rem',
                      color: 'var(--color-muted-gray)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    Purchased: {rev.productName}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .reviews-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          .reviews-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
