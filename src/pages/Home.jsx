import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Maximize2, Flame } from 'lucide-react';
import Hero from '../components/Hero';
import OffcutRail from '../components/OffcutRail';
import MaisonEdit from '../components/MaisonEdit';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import PromoBanner from '../components/PromoBanner';
import SpecialOffers from '../components/SpecialOffers';
import BrandStory from '../components/BrandStory';
import ReviewsSection from '../components/ReviewsSection';
import Newsletter from '../components/Newsletter';
import { categories } from '../data/categories';
import { products } from '../data/products';

export default function Home() {
  const [heroMode, setHeroMode] = useState('offcut'); // 'offcut' or 'velora'

  // New Arrivals: 8 latest products (or marked isNew)
  const newArrivals = products
    .filter((p) => p.isNew || p.id.endsWith('03') || p.id.endsWith('07'))
    .slice(0, 8);

  // Best Sellers: 8 bestselling products
  const bestSellers = products
    .filter((p) => p.bestseller)
    .slice(0, 8);

  return (
    <div className="home-page">
      {/* 5.A. Interactive Hero Section with Switcher */}
      <div style={{ position: 'relative', backgroundColor: heroMode === 'offcut' ? '#0b0b0c' : 'var(--color-cream)' }}>
        {/* Hero Mode Switcher Bar */}
        <div
          style={{
            position: 'absolute',
            top: '16px',
            right: '24px',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: heroMode === 'offcut' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
            padding: '4px 8px',
            borderRadius: '30px',
            backdropFilter: 'blur(10px)',
            border: heroMode === 'offcut' ? '1px solid rgba(255,255,255,0.15)' : '1px solid rgba(0,0,0,0.08)',
          }}
        >
          <button
            onClick={() => setHeroMode('offcut')}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              border: 'none',
              backgroundColor: heroMode === 'offcut' ? '#b3121b' : 'transparent',
              color: '#ffffff',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.04em',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.2s',
            }}
          >
            <Flame size={12} />
            <span>Offcut 3D Rail</span>
          </button>
          <button
            onClick={() => setHeroMode('velora')}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              border: 'none',
              backgroundColor: heroMode === 'velora' ? 'var(--color-charcoal)' : 'transparent',
              color: heroMode === 'offcut' ? '#8d8a86' : 'var(--color-charcoal)',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.04em',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            Velora Editorial
          </button>
          {heroMode === 'offcut' && (
            <Link
              to="/offcut"
              title="Open full screen"
              style={{
                display: 'grid',
                placeItems: 'center',
                padding: '4px',
                color: '#f1efec',
                opacity: 0.8,
              }}
            >
              <Maximize2 size={13} />
            </Link>
          )}
        </div>

        {heroMode === 'offcut' ? (
          <div style={{ position: 'relative' }}>
            <OffcutRail />
          </div>
        ) : (
          <Hero />
        )}
      </div>

      {/* 5.B. Shop by Category */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-cream-light)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">CURATED DEPARTMENTS</span>
            <h2 className="section-title">Explore Our Collections</h2>
            <p className="section-subtitle">
              Everything you love, beautifully brought together. From everyday wardrobe staples to
              restful living objects.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.75rem'
            }}
            className="categories-grid"
          >
            {categories.map((cat, idx) => (
              <CategoryCard key={cat.id} category={cat} featuredLarge={idx === 0 || idx === 3} />
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 992px) {
            .categories-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (max-width: 600px) {
            .categories-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>

      {/* 5.C. New Arrivals */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-cream)' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              marginBottom: '3rem',
              flexWrap: 'wrap',
              gap: '1.5rem'
            }}
          >
            <div>
              <span className="section-label">JUST LANDED</span>
              <h2 className="section-title" style={{ marginBottom: '0.4rem' }}>
                Fresh Finds, Just In
              </h2>
              <p className="section-subtitle" style={{ margin: 0 }}>
                Explore the latest tactile arrivals across all categories.
              </p>
            </div>

            <Link to="/shop?filter=new" className="btn btn-secondary">
              View All New Arrivals <ArrowRight size={16} />
            </Link>
          </div>

          {/* 8 Products Grid */}
          <div className="product-grid">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <Link to="/shop" className="btn btn-primary btn-lg">
              View All Products ({products.length}) <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5.D. Promotional Banner */}
      <PromoBanner />

      {/* 5.D.2. Maison Edit Virtual Try-On Studio */}
      <section style={{ backgroundColor: '#efede9', padding: '4rem 0 3rem', borderTop: '1px solid #e4e1dc', borderBottom: '1px solid #e4e1dc' }}>
        <div className="container" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.4rem' }}>
                <Sparkles size={14} color="#b3121b" />
                <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#b3121b' }}>
                  INTERACTIVE TRY-ON LAB
                </span>
              </div>
              <h2 style={{ fontFamily: '"Bodoni Moda", "Playfair Display", serif', fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 600, color: '#151515', margin: '0 0 0.5rem' }}>
                Maison Edit — Build Your Look
              </h2>
              <p style={{ fontSize: '0.95rem', color: '#5e5c58', maxWidth: '620px', margin: 0, lineHeight: 1.5 }}>
                Mix 81 outfit combinations live on our photoreal 360° turntable. Drag to rotate, test styling scores with an AI stylist, and add full looks directly to your cart.
              </p>
            </div>

            <Link
              to="/try-on"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                borderRadius: '30px',
                backgroundColor: '#151515',
                color: '#ffffff',
                fontSize: '0.85rem',
                fontWeight: 600,
                textDecoration: 'none',
                letterSpacing: '0.04em',
              }}
            >
              <span>Full Screen Studio</span>
              <Maximize2 size={14} />
            </Link>
          </div>
        </div>

        {/* Embedded Interactive Virtual Try-On */}
        <div style={{ maxWidth: '1440px', margin: '0 auto', boxShadow: '0 12px 40px rgba(0,0,0,0.06)', borderRadius: '20px', overflow: 'hidden' }}>
          <MaisonEdit />
        </div>
      </section>

      {/* 5.E. Best Sellers */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-cream)' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              marginBottom: '3rem',
              flexWrap: 'wrap',
              gap: '1.5rem'
            }}
          >
            <div>
              <span className="section-label">COMMUNITY FAVORITES</span>
              <h2 className="section-title" style={{ marginBottom: '0.4rem' }}>
                Customer Favorites
              </h2>
              <p className="section-subtitle" style={{ margin: 0 }}>
                The most cherished pieces, praised for longevity, comfort, and timeless beauty.
              </p>
            </div>

            <Link to="/shop?filter=bestseller" className="btn btn-secondary">
              View All Best Sellers <ArrowRight size={16} />
            </Link>
          </div>

          {/* 8 Bestseller Products */}
          <div className="product-grid">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5.F. Special Offers */}
      <SpecialOffers />

      {/* 5.G. Brand Story */}
      <BrandStory />

      {/* 5.H. Customer Reviews */}
      <ReviewsSection />

      {/* 5.I. Newsletter */}
      <Newsletter />
    </div>
  );
}
