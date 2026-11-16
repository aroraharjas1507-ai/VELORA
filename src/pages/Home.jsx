import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import Hero from '../components/Hero';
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
      {/* 5.A. Hero Section */}
      <Hero />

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
