import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Tag } from 'lucide-react';

export default function SpecialOffers() {
  const offers = [
    {
      id: 'offer-1',
      tag: 'Seasonal Edit',
      title: 'Up to 40% off Selected Fashion',
      description: 'Airy linen shirts, Supima tees, and effortless dresses made for mindful dressing.',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=80',
      link: '/category/fashion',
      buttonText: 'Shop Fashion Sale'
    },
    {
      id: 'offer-2',
      tag: 'Clean Rituals',
      title: 'Beauty Essentials Starting at ₹499',
      description: 'Cold-pressed botanical oils, rose quartz tools, and nourishing Ayurvedic hair elixirs.',
      image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=80',
      link: '/category/beauty',
      buttonText: 'Explore Beauty'
    },
    {
      id: 'offer-3',
      tag: 'Everyday Living',
      title: 'Home Upgrades Under ₹999',
      description: 'Pure soy wax candles, brass incense burners, and tactile ceramics for calm interiors.',
      image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=80',
      link: '/category/home-living',
      buttonText: 'Discover Home'
    }
  ];

  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--color-cream-light)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">Limited Highlights</span>
          <h2 className="section-title">Something Special for You</h2>
          <p className="section-subtitle">
            Curated price drops and seasonal edits across our most cherished everyday categories.
          </p>
        </div>

        {/* 3 Offer Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2rem'
          }}
          className="offers-grid"
        >
          {offers.map((offer) => (
            <div
              key={offer.id}
              style={{
                position: 'relative',
                borderRadius: '20px',
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-subtle)',
                boxShadow: '0 8px 24px -4px rgba(37, 40, 32, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 20px 40px -8px rgba(37, 40, 32, 0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 24px -4px rgba(37, 40, 32, 0.06)';
              }}
            >
              {/* Offer Image */}
              <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                <img
                  src={offer.image}
                  alt={offer.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '14px',
                    left: '14px',
                    backgroundColor: 'rgba(255, 255, 255, 0.94)',
                    backdropFilter: 'blur(4px)',
                    color: 'var(--color-terracotta)',
                    padding: '4px 10px',
                    borderRadius: '9999px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <Tag size={12} />
                  {offer.tag}
                </div>
              </div>

              {/* Offer Content */}
              <div
                style={{
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.4rem',
                      fontWeight: 600,
                      color: 'var(--color-charcoal)',
                      lineHeight: 1.3,
                      marginBottom: '0.65rem'
                    }}
                  >
                    {offer.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.88rem',
                      color: 'var(--color-charcoal-light)',
                      lineHeight: 1.6,
                      marginBottom: '1.5rem'
                    }}
                  >
                    {offer.description}
                  </p>
                </div>

                <Link
                  to={offer.link}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: 'var(--color-sage-dark)',
                    transition: 'gap 0.2s'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.gap = '10px')}
                  onMouseLeave={(e) => (e.currentTarget.style.gap = '6px')}
                >
                  {offer.buttonText} <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .offers-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
