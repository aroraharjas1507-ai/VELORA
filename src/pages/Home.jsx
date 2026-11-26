import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Maximize2 } from 'lucide-react';
import Hero from '../components/Hero';
import AtelierRail from '../components/AtelierRail';
import FittingRoom from '../components/FittingRoom';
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
  // New Arrivals: 8 latest products
  const newArrivals = products
    .filter((p) => p.isNew && p.collection !== 'maison' && p.collection !== 'offcut')
    .concat(products.filter((p) => p.isNew && (p.collection === 'maison' || p.collection === 'offcut')))
    .slice(0, 8);

  // Best Sellers: 8 bestselling products
  const bestSellers = products
    .filter((p) => p.bestseller && p.collection !== 'maison' && p.collection !== 'offcut')
    .concat(products.filter((p) => p.bestseller && (p.collection === 'maison' || p.collection === 'offcut')))
    .slice(0, 8);

  return (
    <div className="home-page">
      {/* 5.A. Editorial Brand Hero */}
      <Hero />

      {/* 5.A.2. The Atelier Rail Section */}
      <section
        id="atelier-rail"
        style={{
          backgroundColor: 'var(--color-cream)',
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: '4rem',
          paddingBottom: '3.5rem',
        }}
      >
        <div className="container">
          <div className="section-header" style={{ marginBottom: '2.25rem' }}>
            <span className="section-label">THE ATELIER RAIL</span>
            <h2 className="section-title">Tactile Knits & Heavy Jersey</h2>
            <p className="section-subtitle">
              Slide along the rail · take a piece down to see it close.
            </p>
          </div>
        </div>

        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <AtelierRail />
        </div>

        <div className="container" style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/atelier" className="btn btn-secondary">
            <span>Open Full-Screen Atelier Rail</span>
            <Maximize2 size={14} />
          </Link>
        </div>
      </section>

      {/* Connected Experience Storyline */}
      <section
        style={{
          backgroundColor: 'var(--color-soft-sage-light)',
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '1.6rem 0',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '1rem 1.75rem',
            textAlign: 'center',
          }}
        >
          <a
            href="#atelier-rail"
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: '1.08rem',
              color: 'var(--color-charcoal)',
              textDecoration: 'none',
            }}
          >
            01. Pick from the rail
          </a>
          <span style={{ color: 'var(--color-terracotta)', fontWeight: 600 }}>→</span>
          <a
            href="#fitting-room"
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: '1.08rem',
              color: 'var(--color-charcoal)',
              textDecoration: 'none',
            }}
          >
            02. Try it in the fitting room
          </a>
          <span style={{ color: 'var(--color-terracotta)', fontWeight: 600 }}>→</span>
          <Link
            to="/cart"
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: '1.08rem',
              color: 'var(--color-charcoal)',
              textDecoration: 'none',
            }}
          >
            03. Add the look to your bag
          </Link>
        </div>
      </section>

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

      {/* 5.D.2. The Velora Fitting Room */}
      <section
        id="fitting-room"
        style={{
          backgroundColor: 'var(--color-cream-subtle)',
          padding: '4.5rem 0 3.5rem',
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container" style={{ marginBottom: '2.25rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.25rem',
            }}
          >
            <div>
              <span
                className="section-label"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <Sparkles size={13} />
                <span>THE FITTING ROOM</span>
              </span>
              <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
                Style Pieces Together
              </h2>
              <p className="section-subtitle" style={{ maxWidth: '620px', margin: 0 }}>
                Pair tops, skirts, footwear, and leather bags on the turntable. Turn the look to
                check proportions, review your fit notes, and add every piece straight to your bag.
              </p>
            </div>

            <Link
              to="/fitting-room"
              className="btn btn-dark"
              style={{ borderRadius: 'var(--radius-full)' }}
            >
              <span>Full-Screen Fitting Room</span>
              <Maximize2 size={14} />
            </Link>
          </div>
        </div>

        {/* Embedded Fitting Room */}
        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            boxShadow: 'var(--shadow-lg)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-subtle)',
            overflow: 'hidden',
          }}
        >
          <FittingRoom />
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
