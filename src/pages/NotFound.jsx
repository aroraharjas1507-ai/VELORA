import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight, Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div
      style={{
        backgroundColor: 'var(--color-cream)',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 1.5rem'
      }}
    >
      <div
        style={{
          maxWidth: '520px',
          textAlign: 'center',
          backgroundColor: '#FFFFFF',
          borderRadius: '24px',
          padding: 'clamp(2.5rem, 5vw, 4rem)',
          border: '1px solid var(--border-subtle)',
          boxShadow: '0 16px 40px rgba(37, 40, 32, 0.08)'
        }}
      >
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-soft-sage)',
            color: 'var(--color-sage-dark)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem auto'
          }}
        >
          <Compass size={40} />
        </div>

        <span className="section-label">ERROR 404</span>

        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.1rem, 4vw, 2.9rem)',
            fontWeight: 500,
            color: 'var(--color-charcoal)',
            marginBottom: '0.75rem'
          }}
        >
          Oops! This page wandered off.
        </h1>

        <p
          style={{
            fontSize: '1.02rem',
            color: 'var(--color-charcoal-light)',
            lineHeight: 1.65,
            marginBottom: '2rem'
          }}
        >
          The link you followed may be expired or the address might have been moved. Let's guide you
          back to something lovely.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <Link to="/" className="btn btn-primary btn-lg">
            <Home size={18} /> Back to Home
          </Link>
          <Link to="/shop" className="btn btn-secondary">
            <Search size={16} /> Browse All Products
          </Link>
        </div>

        <div style={{ marginTop: '2.5rem', paddingTop: '1.75rem', borderTop: '1px solid var(--border-subtle)' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--color-muted-gray)', display: 'block', marginBottom: '8px' }}>
            Popular Curations:
          </span>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/category/fashion" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-sage-dark)' }}>
              Fashion
            </Link>
            <span style={{ color: 'var(--color-border)' }}>•</span>
            <Link to="/category/beauty" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-sage-dark)' }}>
              Beauty
            </Link>
            <span style={{ color: 'var(--color-border)' }}>•</span>
            <Link to="/category/home-living" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-sage-dark)' }}>
              Home & Living
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
