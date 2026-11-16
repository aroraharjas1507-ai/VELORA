import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Star, ShieldCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section
      style={{
        position: 'relative',
        backgroundColor: 'var(--color-cream)',
        paddingTop: '3.5rem',
        paddingBottom: '5rem',
        overflow: 'hidden'
      }}
    >
      {/* Subtle organic background blur shapes */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          right: '5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(221, 229, 213, 0.45) 0%, rgba(248, 245, 239, 0) 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '0%',
          left: '-5%',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(200, 121, 91, 0.12) 0%, rgba(248, 245, 239, 0) 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '3.5rem 2.5rem',
            alignItems: 'center'
          }}
          className="hero-grid"
        >
          {/* Left Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ gridColumn: 'span 7' }}
            className="hero-text-col"
          >
            {/* Small Label */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '0.45rem 1rem',
                backgroundColor: 'var(--color-soft-sage)',
                borderRadius: '9999px',
                marginBottom: '1.75rem',
                boxShadow: '0 2px 6px rgba(138, 154, 123, 0.15)'
              }}
            >
              <Sparkles size={14} style={{ color: 'var(--color-sage-dark)' }} />
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--color-charcoal)'
                }}
              >
                THE VELORA EDIT
              </span>
            </div>

            {/* Main Editorial Heading */}
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 4.4rem)',
                fontFamily: 'var(--font-serif)',
                fontWeight: 500,
                lineHeight: 1.12,
                color: 'var(--color-charcoal)',
                letterSpacing: '-0.025em',
                marginBottom: '1.5rem'
              }}
            >
              Find Your Everyday <span style={{ fontStyle: 'italic', fontWeight: 400 }}>Favorites.</span>
            </h1>

            {/* Description */}
            <p
              style={{
                fontSize: 'clamp(1.05rem, 1.8vw, 1.22rem)',
                color: 'var(--color-charcoal-light)',
                lineHeight: 1.7,
                marginBottom: '2.5rem',
                maxWidth: '560px'
              }}
            >
              Thoughtfully curated fashion, beauty, and lifestyle essentials designed to make every
              day feel extraordinary. Made with organic textiles, natural botanicals, and conscious
              craftsmanship.
            </p>

            {/* CTAs */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '3rem'
              }}
            >
              <Link to="/shop" className="btn btn-primary btn-lg">
                SHOP COLLECTION <ArrowRight size={18} />
              </Link>
              <Link to="/shop?filter=new" className="btn btn-secondary btn-lg">
                EXPLORE NEW ARRIVALS
              </Link>
            </div>

            {/* Social Proof / Stats Strip */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '2.5rem',
                paddingTop: '2rem',
                borderTop: '1px solid var(--border-medium)',
                flexWrap: 'wrap'
              }}
            >
              <div>
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.85rem',
                    fontWeight: 600,
                    lineHeight: 1,
                    color: 'var(--color-charcoal)'
                  }}
                >
                  42+
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-muted-gray)' }}>
                  Artisanal Essentials
                </span>
              </div>

              <div style={{ width: '1px', height: '36px', backgroundColor: 'var(--border-medium)' }} />

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '3px', marginBottom: '2px' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="#C8795B" stroke="#C8795B" />
                  ))}
                  <span style={{ fontWeight: 700, fontSize: '0.9rem', marginLeft: '4px' }}>4.9</span>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-muted-gray)' }}>
                  From 12,000+ Happy Homes
                </span>
              </div>

              <div style={{ width: '1px', height: '36px', backgroundColor: 'var(--border-medium)' }} />

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={22} style={{ color: 'var(--color-sage-dark)' }} />
                <span style={{ fontSize: '0.8rem', color: 'var(--color-muted-gray)', maxWidth: '120px' }}>
                  100% Verified Quality
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Image Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ gridColumn: 'span 5', position: 'relative' }}
            className="hero-image-col"
          >
            {/* Main Featured Image Frame */}
            <div
              style={{
                position: 'relative',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 24px 60px -12px rgba(37, 40, 32, 0.22)',
                backgroundColor: '#EAE5DB',
                aspectRatio: '4/5'
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1100&q=85"
                alt="VELORA Lifestyle Collection"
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
                  background: 'linear-gradient(to top, rgba(20, 22, 18, 0.3) 0%, transparent 60%)'
                }}
              />
            </div>

            {/* Floating Promotional Card (Bottom Left of Image) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{
                position: 'absolute',
                bottom: '-24px',
                left: '-28px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '1.15rem 1.35rem',
                boxShadow: '0 16px 36px rgba(37, 40, 32, 0.16)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                maxWidth: '280px',
                zIndex: 4
              }}
              className="hero-floating-card"
            >
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  backgroundColor: '#F3EFE7',
                  flexShrink: 0
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=200&q=80"
                  alt="French Linen Shirt"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <div>
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--color-sage-dark)'
                  }}
                >
                  Featured Highlight
                </span>
                <p
                  style={{
                    fontSize: '0.86rem',
                    fontWeight: 600,
                    color: 'var(--color-charcoal)',
                    lineHeight: 1.25,
                    marginBottom: '2px'
                  }}
                >
                  French Linen Camp Shirt
                </p>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-terracotta)' }}>
                  ₹2,899 <span style={{ fontWeight: 400, color: 'var(--color-muted-gray)', textDecoration: 'line-through', fontSize: '0.72rem' }}>₹3,899</span>
                </span>
              </div>
            </motion.div>

            {/* Small Decorative Badge (Top Right of Image) */}
            <div
              style={{
                position: 'absolute',
                top: '-16px',
                right: '-16px',
                backgroundColor: 'var(--color-soft-sage)',
                color: 'var(--color-charcoal)',
                borderRadius: '50%',
                width: '84px',
                height: '84px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                border: '3px solid #FFFFFF',
                textAlign: 'center',
                lineHeight: 1.1,
                zIndex: 4
              }}
              className="hero-badge-circle"
            >
              <span style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase' }}>
                Organic
              </span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 700 }}>
                100%
              </span>
              <span style={{ fontSize: '0.6rem', color: 'var(--color-charcoal-light)' }}>
                Mindful
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .hero-text-col {
            grid-column: span 12 !important;
            text-align: center;
          }
          .hero-text-col p {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-text-col > div {
            justify-content: center;
          }
          .hero-image-col {
            grid-column: span 12 !important;
            max-width: 520px;
            margin: 0 auto;
          }
          .hero-floating-card {
            left: 10px !important;
            bottom: -15px !important;
          }
        }
        @media (max-width: 480px) {
          .hero-floating-card {
            display: none !important;
          }
          .hero-badge-circle {
            top: 10px !important;
            right: 10px !important;
          }
        }
      `}</style>
    </section>
  );
}
