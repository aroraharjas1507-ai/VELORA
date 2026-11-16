import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, ArrowLeft, SlidersHorizontal, Sparkles } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { categories } from '../data/categories';
import { products } from '../data/products';

export default function CategoryPage() {
  const { categorySlug } = useParams();

  // Find category details
  const category = categories.find((c) => c.slug === categorySlug) || {
    id: categorySlug,
    name: categorySlug ? categorySlug.replace('-', ' ') : 'Collection',
    tagline: 'Curated essentials',
    description: 'Thoughtfully curated lifestyle products designed for elevated living.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80',
    subcategories: []
  };

  const [selectedSubcategory, setSelectedSubcategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  // Filter products by this category
  const categoryProducts = useMemo(() => {
    return products
      .filter((p) => p.category === categorySlug)
      .filter((p) => {
        if (selectedSubcategory !== 'all') {
          return p.subcategory === selectedSubcategory;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        if (sortBy === 'rating') return b.rating - a.rating;
        return (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0);
      });
  }, [categorySlug, selectedSubcategory, sortBy]);

  // Other categories for footer cross-sell
  const otherCategories = categories.filter((c) => c.slug !== categorySlug);

  return (
    <div style={{ backgroundColor: 'var(--color-cream)', minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* Category Hero Banner */}
      <div
        style={{
          position: 'relative',
          minHeight: '340px',
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#252820',
          overflow: 'hidden'
        }}
      >
        <img
          src={category.image}
          alt={category.name}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.42
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, rgba(20, 22, 18, 0.9) 0%, rgba(20, 22, 18, 0.4) 100%)'
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2, padding: '3.5rem 1.5rem' }}>
          {/* Breadcrumbs */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.8rem',
              color: 'var(--color-soft-sage)',
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em'
            }}
          >
            <Link to="/" style={{ color: 'var(--color-cream-subtle)' }}>
              Home
            </Link>
            <ChevronRight size={14} />
            <Link to="/shop" style={{ color: 'var(--color-cream-subtle)' }}>
              Categories
            </Link>
            <ChevronRight size={14} />
            <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{category.name}</span>
          </div>

          <span
            style={{
              display: 'inline-block',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: 'var(--color-soft-sage)',
              marginBottom: '0.5rem'
            }}
          >
            {category.tagline}
          </span>

          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.4rem, 5vw, 4rem)',
              color: '#FFFFFF',
              fontWeight: 500,
              lineHeight: 1.15,
              marginBottom: '0.75rem'
            }}
          >
            {category.name}
          </h1>

          <p
            style={{
              fontSize: '1.05rem',
              color: 'rgba(255, 255, 255, 0.85)',
              maxWidth: '560px',
              lineHeight: 1.6
            }}
          >
            {category.description}
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div className="container" style={{ marginTop: '2.5rem' }}>
        {/* Controls Bar: Subcategories and Sort */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            paddingBottom: '1.5rem',
            borderBottom: '1px solid var(--border-subtle)',
            marginBottom: '2.5rem'
          }}
        >
          {/* Subcategories Filter Pills */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setSelectedSubcategory('all')}
              style={{
                padding: '0.45rem 1rem',
                borderRadius: '9999px',
                fontSize: '0.84rem',
                fontWeight: 600,
                backgroundColor:
                  selectedSubcategory === 'all' ? 'var(--color-charcoal)' : '#FFFFFF',
                color: selectedSubcategory === 'all' ? 'var(--color-cream)' : 'var(--color-charcoal)',
                border: '1px solid var(--border-medium)',
                transition: 'all 0.2s'
              }}
            >
              All {category.name} ({categoryProducts.length})
            </button>

            {category.subcategories?.map((sub) => (
              <button
                key={sub}
                onClick={() => setSelectedSubcategory(sub)}
                style={{
                  padding: '0.45rem 1rem',
                  borderRadius: '9999px',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  backgroundColor:
                    selectedSubcategory === sub ? 'var(--color-charcoal)' : '#FFFFFF',
                  color: selectedSubcategory === sub ? 'var(--color-cream)' : 'var(--color-charcoal)',
                  border: '1px solid var(--border-medium)',
                  transition: 'all 0.2s'
                }}
              >
                {sub}
              </button>
            ))}
          </div>

          {/* Sort By Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                fontSize: '0.82rem',
                fontWeight: 600,
                color: 'var(--color-muted-gray)',
                textTransform: 'uppercase'
              }}
            >
              Sort by:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-medium)',
                borderRadius: '8px',
                padding: '0.5rem 1rem',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--color-charcoal)',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="featured">Featured Curations</option>
              <option value="newest">New Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Product Cards Grid */}
        {categoryProducts.length > 0 ? (
          <div className="product-grid">
            {categoryProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div
            style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              border: '1px solid var(--border-subtle)'
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              No Products in this Subcategory
            </h3>
            <p style={{ color: 'var(--color-muted-gray)', marginBottom: '1.5rem' }}>
              We are working on bringing more artisanal pieces to this category soon.
            </p>
            <button
              onClick={() => setSelectedSubcategory('all')}
              className="btn btn-secondary"
            >
              View All {category.name}
            </button>
          </div>
        )}

        {/* Explore Other Departments Strip */}
        <div style={{ marginTop: '5rem', paddingTop: '3.5rem', borderTop: '1px solid var(--border-medium)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>
              Explore Other Collections
            </h3>
            <Link to="/shop" style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-sage-dark)' }}>
              All Collections →
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem'
            }}
          >
            {otherCategories.slice(0, 4).map((c) => (
              <Link
                key={c.id}
                to={`/category/${c.slug}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  backgroundColor: '#FFFFFF',
                  padding: '12px',
                  borderRadius: '12px',
                  border: '1px solid var(--border-subtle)',
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 18px rgba(0,0,0,0.06)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <img
                  src={c.image}
                  alt={c.name}
                  style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover' }}
                />
                <div>
                  <h4 style={{ fontSize: '0.92rem', color: 'var(--color-charcoal)' }}>{c.name}</h4>
                  <span style={{ fontSize: '0.74rem', color: 'var(--color-muted-gray)' }}>
                    {c.itemCount}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
