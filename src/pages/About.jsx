import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, HeartHandshake, ShieldCheck, Sparkles, Feather } from 'lucide-react';

export default function About() {
  return (
    <div style={{ backgroundColor: 'var(--color-cream)', minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* Editorial Hero */}
      <section
        style={{
          backgroundColor: 'var(--color-soft-sage-light)',
          paddingTop: '5rem',
          paddingBottom: '5rem',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center'
        }}
      >
        <div className="container-narrow">
          <span className="section-label">OUR MANIFESTO</span>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
              fontWeight: 500,
              color: 'var(--color-charcoal)',
              lineHeight: 1.15,
              marginBottom: '1.5rem',
              letterSpacing: '-0.02em'
            }}
          >
            Shopping Should Feel Like <span style={{ fontStyle: 'italic' }}>Discovery.</span>
          </h1>
          <p
            style={{
              fontSize: '1.18rem',
              color: 'var(--color-charcoal-light)',
              lineHeight: 1.8,
              maxWidth: '680px',
              margin: '0 auto'
            }}
          >
            VELORA was created with one simple idea: everyday shopping can be beautiful, thoughtful,
            and effortless. We curate products that combine quality, functionality, and timeless style,
            helping you discover little things that make a big difference.
          </p>
        </div>
      </section>

      {/* Narrative Section: Our Story */}
      <section className="section-padding">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, 1fr)',
              gap: '4rem 3rem',
              alignItems: 'center'
            }}
            className="about-grid"
          >
            <div style={{ gridColumn: 'span 6' }} className="about-image-col">
              <div
                style={{
                  borderRadius: '24px',
                  overflow: 'hidden',
                  boxShadow: '0 20px 48px rgba(37, 40, 32, 0.12)',
                  aspectRatio: '4/5'
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80"
                  alt="VELORA Studio and Curation"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>

            <div style={{ gridColumn: 'span 6' }} className="about-text-col">
              <span className="section-label">THE BEGINNING</span>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  fontWeight: 500,
                  marginBottom: '1.25rem',
                  lineHeight: 1.2
                }}
              >
                Our Story
              </h2>
              <p
                style={{
                  fontSize: '1.05rem',
                  color: 'var(--color-charcoal-light)',
                  lineHeight: 1.75,
                  marginBottom: '1.25rem'
                }}
              >
                In a world crowded with disposable goods and algorithmic sameness, VELORA was born
                from a desire for intentionality. We wanted a marketplace that felt less like a noisy
                supermarket and more like walking into an impeccably curated design boutique.
              </p>
              <p
                style={{
                  fontSize: '1.05rem',
                  color: 'var(--color-charcoal-light)',
                  lineHeight: 1.75,
                  marginBottom: '2rem'
                }}
              >
                Every piece in our catalog is individually evaluated for material integrity, tactile
                warmth, and longevity. Whether it is an undated linen planner or a hand-thrown
                stoneware lamp, our objects are made to be loved for years, not weeks.
              </p>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/shop" className="btn btn-primary">
                  Explore Collections <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="btn btn-secondary">
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values Grid */}
      <section
        className="section-padding"
        style={{
          backgroundColor: '#FFFFFF',
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <div className="container">
          <div className="section-header">
            <span className="section-label">PILLARS OF VELORA</span>
            <h2 className="section-title">Our Values</h2>
            <p className="section-subtitle">
              The foundational convictions that guide every curation decision we make.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2rem'
            }}
            className="values-grid"
          >
            <div
              style={{
                padding: '2rem',
                borderRadius: '16px',
                backgroundColor: 'var(--color-cream-light)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-soft-sage)',
                  color: 'var(--color-sage-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem'
                }}
              >
                <Leaf size={22} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-serif)', marginBottom: '0.65rem' }}>
                Conscious Materiality
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-charcoal-light)', lineHeight: 1.6 }}>
                We prioritize renewable, biodegradable, and low-impact raw materials: French flax linen,
                GOTS organic cotton, soy wax, and solid brass.
              </p>
            </div>

            <div
              style={{
                padding: '2rem',
                borderRadius: '16px',
                backgroundColor: 'var(--color-cream-light)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-terracotta-soft)',
                  color: 'var(--color-terracotta)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem'
                }}
              >
                <Feather size={22} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-serif)', marginBottom: '0.65rem' }}>
                Tactile Quiet Luxury
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-charcoal-light)', lineHeight: 1.6 }}>
                True elegance whispers. Our aesthetics avoid loud branding and hyper-saturated colors
                in favor of warm earth tones, textural weaves, and organic silhouettes.
              </p>
            </div>

            <div
              style={{
                padding: '2rem',
                borderRadius: '16px',
                backgroundColor: 'var(--color-cream-light)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-cream)',
                  color: 'var(--color-charcoal)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem'
                }}
              >
                <HeartHandshake size={22} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-serif)', marginBottom: '0.65rem' }}>
                Ethical Partnerships
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-charcoal-light)', lineHeight: 1.6 }}>
                We partner directly with family ateliers and certified ethical workshops, guaranteeing
                fair wages, safe conditions, and respect for generational craft.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes VELORA Different */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <span className="section-label">DIFFERENT BY DESIGN</span>
            <h2 className="section-title">What Makes VELORA Different</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.75rem',
              maxWidth: '1000px',
              margin: '0 auto'
            }}
          >
            {[
              {
                num: '01',
                title: 'No Dropshipping Jargon',
                desc: 'Every item listed has been physically held, evaluated, and vetted by our in-house studio before ever reaching our catalog.'
              },
              {
                num: '02',
                title: 'Plastic-Free Packaging',
                desc: 'We package your orders exclusively in recycled kraft cardboard, water-activated paper tape, and biodegradable cornstarch cushioning.'
              },
              {
                num: '03',
                title: 'Transparent Pricing in INR',
                desc: 'No hidden currency conversions or surprise checkout fees. Transparent all-inclusive prices with free shipping on qualifying orders.'
              }
            ].map((diff) => (
              <div
                key={diff.num}
                style={{
                  padding: '1.75rem',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.8rem',
                    fontWeight: 700,
                    color: 'var(--color-sage)',
                    display: 'block',
                    marginBottom: '0.5rem'
                  }}
                >
                  {diff.num}
                </span>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{diff.title}</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--color-charcoal-light)', lineHeight: 1.6 }}>
                  {diff.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
          .about-image-col, .about-text-col {
            grid-column: span 12 !important;
          }
          .values-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
