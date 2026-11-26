import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  SlidersHorizontal,
  X,
  Search,
  Check,
  Star,
  ChevronDown,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { formatPrice } from '../utils/formatPrice';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read initial states from query params
  const initialCategory = searchParams.get('category') || 'all';
  const initialFilter = searchParams.get('filter') || 'all';
  const initialSearch = searchParams.get('search') || '';

  // Filter & Search states
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [priceRange, setPriceRange] = useState([0, 45000]);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(initialFilter === 'sale');
  const [sortBy, setSortBy] = useState(
    initialFilter === 'bestseller'
      ? 'popularity'
      : initialFilter === 'new'
      ? 'newest'
      : 'featured'
  );

  // Mobile Filter Drawer toggle
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync state if query params change externally
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);

    const q = searchParams.get('search');
    if (q !== null) setSearchQuery(q);

    const f = searchParams.get('filter');
    if (f === 'bestseller') setSortBy('popularity');
    if (f === 'new') setSortBy('newest');
    if (f === 'sale') setOnSaleOnly(true);
  }, [searchParams]);

  // Available subcategories for current category
  const availableSubcategories = useMemo(() => {
    if (selectedCategory === 'all') return [];
    const catObj = categories.find((c) => c.slug === selectedCategory);
    return catObj ? catObj.subcategories : [];
  }, [selectedCategory]);

  // Reset subcategory if category changes
  const handleCategoryChange = (slug) => {
    setSelectedCategory(slug);
    setSelectedSubcategory('all');
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedSubcategory('all');
    setSearchQuery('');
    setPriceRange([0, 45000]);
    setMinRating(0);
    setInStockOnly(false);
    setOnSaleOnly(false);
    setSortBy('featured');
    setSearchParams({});
  };

  // Active filter count for badge
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== 'all') count++;
    if (selectedSubcategory !== 'all') count++;
    if (searchQuery.trim()) count++;
    if (priceRange[0] > 0 || priceRange[1] < 45000) count++;
    if (minRating > 0) count++;
    if (inStockOnly) count++;
    if (onSaleOnly) count++;
    return count;
  }, [selectedCategory, selectedSubcategory, searchQuery, priceRange, minRating, inStockOnly, onSaleOnly]);

  // Filtered & Sorted products computation
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category Filter
        if (selectedCategory !== 'all' && p.category !== selectedCategory) {
          return false;
        }

        // Subcategory Filter
        if (selectedSubcategory !== 'all' && p.subcategory !== selectedSubcategory) {
          return false;
        }

        // Search Query Filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchName = p.name.toLowerCase().includes(q);
          const matchCat = p.categoryName.toLowerCase().includes(q);
          const matchSub = p.subcategory.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          const matchTags = p.tags?.some((t) => t.toLowerCase().includes(q));
          if (!matchName && !matchCat && !matchSub && !matchDesc && !matchTags) {
            return false;
          }
        }

        // Price Filter
        if (p.price < priceRange[0] || p.price > priceRange[1]) {
          return false;
        }

        // Rating Filter
        if (minRating > 0 && p.rating < minRating) {
          return false;
        }

        // Stock Filter
        if (inStockOnly && p.stock <= 0) {
          return false;
        }

        // On Sale Filter
        if (onSaleOnly && (!p.originalPrice || p.originalPrice <= p.price)) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        if (sortBy === 'popularity') return b.reviewCount - a.reviewCount;
        if (sortBy === 'rating') return b.rating - a.rating;
        // Default 'featured'
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [
    selectedCategory,
    selectedSubcategory,
    searchQuery,
    priceRange,
    minRating,
    inStockOnly,
    onSaleOnly,
    sortBy
  ]);

  return (
    <div style={{ backgroundColor: 'var(--color-cream)', minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* Header Banner */}
      <div
        style={{
          backgroundColor: 'var(--color-soft-sage-light)',
          paddingTop: '3.5rem',
          paddingBottom: '3.5rem',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center'
        }}
      >
        <div className="container">
          <span className="section-label">ALL DEPARTMENTS</span>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
              fontWeight: 500,
              color: 'var(--color-charcoal)',
              marginBottom: '0.75rem'
            }}
          >
            Shop All Products
          </h1>
          <p
            style={{
              fontSize: '1.05rem',
              color: 'var(--color-charcoal-light)',
              maxWidth: '560px',
              margin: '0 auto'
            }}
          >
            Explore everything from everyday essentials to little luxuries, thoughtfully designed to
            enrich every hour of your life.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container" style={{ marginTop: '2.5rem' }}>
        {/* Top Control Bar: Search, Category Pills, Filter button, and Sorting */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            paddingBottom: '1.5rem',
            borderBottom: '1px solid var(--border-subtle)',
            marginBottom: '2rem'
          }}
        >
          {/* Left: Mobile Filter Button + Product Count */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="mobile-filter-btn"
              style={{
                display: 'none',
                alignItems: 'center',
                gap: '8px',
                padding: '0.65rem 1.25rem',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-medium)',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '0.85rem'
              }}
            >
              <SlidersHorizontal size={16} />
              <span>Filters</span>
              {activeFiltersCount > 0 && (
                <span
                  style={{
                    backgroundColor: 'var(--color-sage-dark)',
                    color: '#FFFFFF',
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.7rem'
                  }}
                >
                  {activeFiltersCount}
                </span>
              )}
            </button>

            <span style={{ fontSize: '0.92rem', color: 'var(--color-charcoal-light)' }}>
              Showing{' '}
              <strong style={{ color: 'var(--color-charcoal)' }}>
                {filteredProducts.length}
              </strong>{' '}
              of {products.length} products
            </span>
          </div>

          {/* Right: Search Input + Sorting Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            {/* Inline Search Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-medium)',
                borderRadius: '8px',
                padding: '0.45rem 0.85rem',
                width: '240px'
              }}
            >
              <Search size={16} style={{ color: 'var(--color-muted-gray)' }} />
              <input
                type="text"
                placeholder="Filter by keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  border: 'none',
                  outline: 'none',
                  fontSize: '0.86rem',
                  width: '100%',
                  background: 'transparent'
                }}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} style={{ color: 'var(--color-muted-gray)' }}>
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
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
                  padding: '0.55rem 1rem',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  color: 'var(--color-charcoal)',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="featured">Featured Curations</option>
                <option value="newest">Newest Arrivals</option>
                <option value="popularity">Customer Favorites</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '1.25rem',
            marginBottom: '1.5rem'
          }}
        >
          <button
            onClick={() => handleCategoryChange('all')}
            style={{
              padding: '0.55rem 1.15rem',
              borderRadius: '9999px',
              fontSize: '0.85rem',
              fontWeight: 600,
              backgroundColor: selectedCategory === 'all' ? 'var(--color-charcoal)' : '#FFFFFF',
              color: selectedCategory === 'all' ? 'var(--color-cream)' : 'var(--color-charcoal)',
              border: '1px solid var(--border-medium)',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s'
            }}
          >
            All Collections ({products.length})
          </button>

          {categories.map((c) => {
            const isSelected = selectedCategory === c.slug;
            return (
              <button
                key={c.id}
                onClick={() => handleCategoryChange(c.slug)}
                style={{
                  padding: '0.55rem 1.15rem',
                  borderRadius: '9999px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  backgroundColor: isSelected ? 'var(--color-charcoal)' : '#FFFFFF',
                  color: isSelected ? 'var(--color-cream)' : 'var(--color-charcoal)',
                  border: '1px solid var(--border-medium)',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s'
                }}
              >
                {c.name}
              </button>
            );
          })}
        </div>

        {/* Subcategories (if a category is active) */}
        {availableSubcategories.length > 0 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginBottom: '2rem',
              flexWrap: 'wrap'
            }}
          >
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 600,
                color: 'var(--color-muted-gray)',
                marginRight: '6px',
                textTransform: 'uppercase'
              }}
            >
              Subcategories:
            </span>
            <button
              onClick={() => setSelectedSubcategory('all')}
              style={{
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                backgroundColor:
                  selectedSubcategory === 'all' ? 'var(--color-soft-sage)' : 'transparent',
                color: 'var(--color-charcoal)',
                border: selectedSubcategory === 'all' ? 'none' : '1px solid var(--border-subtle)'
              }}
            >
              All
            </button>
            {availableSubcategories.map((sub) => (
              <button
                key={sub}
                onClick={() => setSelectedSubcategory(sub)}
                style={{
                  padding: '4px 10px',
                  borderRadius: '6px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  backgroundColor:
                    selectedSubcategory === sub ? 'var(--color-soft-sage)' : 'transparent',
                  color: 'var(--color-charcoal)',
                  border: selectedSubcategory === sub ? 'none' : '1px solid var(--border-subtle)'
                }}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        {/* Layout: Sidebar + Product Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '260px 1fr',
            gap: '2.5rem',
            alignItems: 'start'
          }}
          className="shop-layout-grid"
        >
          {/* Desktop Filter Sidebar */}
          <aside
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '1.75rem',
              border: '1px solid var(--border-subtle)',
              position: 'sticky',
              top: '90px'
            }}
            className="desktop-filter-sidebar"
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '1rem',
                borderBottom: '1px solid var(--border-subtle)',
                marginBottom: '1.5rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <SlidersHorizontal size={18} style={{ color: 'var(--color-sage-dark)' }} />
                <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Filter Products</h4>
              </div>
              {activeFiltersCount > 0 && (
                <button
                  onClick={resetFilters}
                  style={{
                    fontSize: '0.76rem',
                    color: 'var(--color-terracotta)',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <RotateCcw size={12} /> Clear
                </button>
              )}
            </div>

            {/* Price Filter */}
            <div style={{ marginBottom: '1.75rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.85rem'
                }}
              >
                <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>Max Price</span>
                <span
                  style={{
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    color: 'var(--color-sage-dark)'
                  }}
                >
                  {formatPrice(priceRange[1])}
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="45000"
                step="500"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                style={{
                  width: '100%',
                  accentColor: 'var(--color-sage-dark)',
                  cursor: 'pointer'
                }}
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.75rem',
                  color: 'var(--color-muted-gray)',
                  marginTop: '4px'
                }}
              >
                <span>₹500</span>
                <span>₹45,000</span>
              </div>
            </div>

            {/* Quick Price Buckets */}
            <div style={{ marginBottom: '1.75rem' }}>
              <span
                style={{
                  display: 'block',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  marginBottom: '0.65rem'
                }}
              >
                Price Presets
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {[
                  { label: 'Under ₹1,500', range: [0, 1500] },
                  { label: '₹1,500 – ₹4,000', range: [1500, 4000] },
                  { label: '₹4,000 – ₹10,000', range: [4000, 10000] },
                  { label: 'Above ₹10,000', range: [10000, 45000] }
                ].map((preset) => {
                  const isActive =
                    priceRange[0] === preset.range[0] && priceRange[1] === preset.range[1];
                  return (
                    <button
                      key={preset.label}
                      onClick={() => setPriceRange(preset.range)}
                      style={{
                        textAlign: 'left',
                        padding: '6px 10px',
                        borderRadius: '6px',
                        fontSize: '0.82rem',
                        fontWeight: 500,
                        backgroundColor: isActive ? 'var(--color-soft-sage)' : 'transparent',
                        color: 'var(--color-charcoal)',
                        transition: 'background 0.15s'
                      }}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Rating Filter */}
            <div style={{ marginBottom: '1.75rem' }}>
              <span
                style={{
                  display: 'block',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  marginBottom: '0.65rem'
                }}
              >
                Customer Rating
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {[
                  { label: 'All Ratings', min: 0 },
                  { label: '4.8 ★ & above', min: 4.8 },
                  { label: '4.5 ★ & above', min: 4.5 }
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setMinRating(item.min)}
                    style={{
                      textAlign: 'left',
                      padding: '6px 10px',
                      borderRadius: '6px',
                      fontSize: '0.82rem',
                      fontWeight: 500,
                      backgroundColor: minRating === item.min ? 'var(--color-soft-sage)' : 'transparent',
                      color: 'var(--color-charcoal)'
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles: In Stock & On Sale */}
            <div
              style={{
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem'
              }}
            >
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  cursor: 'pointer'
                }}
              >
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  style={{ accentColor: 'var(--color-sage-dark)' }}
                />
                In Stock Only
              </label>

              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  cursor: 'pointer'
                }}
              >
                <input
                  type="checkbox"
                  checked={onSaleOnly}
                  onChange={(e) => setOnSaleOnly(e.target.checked)}
                  style={{ accentColor: 'var(--color-terracotta)' }}
                />
                Discounted / On Sale Only
              </label>
            </div>
          </aside>

          {/* Product Grid Area */}
          <div>
            {filteredProducts.length > 0 ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '1.75rem'
                }}
                className="shop-cards-grid"
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              /* Empty Search Results State */
              <div
                style={{
                  textAlign: 'center',
                  padding: '4rem 2rem',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-cream)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.25rem auto',
                    color: 'var(--color-muted-gray)'
                  }}
                >
                  <Search size={28} />
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.6rem',
                    marginBottom: '0.5rem'
                  }}
                >
                  No Matching Products Found
                </h3>
                <p
                  style={{
                    color: 'var(--color-muted-gray)',
                    fontSize: '0.95rem',
                    maxWidth: '420px',
                    margin: '0 auto 1.75rem auto'
                  }}
                >
                  We couldn't find anything matching your selected filters. Try broadening your
                  criteria or clearing all filters.
                </p>
                <button onClick={resetFilters} className="btn btn-primary">
                  <RotateCcw size={16} /> Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 99999 }}>
          <div
            onClick={() => setMobileFilterOpen(false)}
            style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)' }}
          />
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              right: 0,
              width: '85%',
              maxWidth: '360px',
              backgroundColor: '#FFFFFF',
              boxShadow: '-4px 0 24px rgba(0,0,0,0.15)',
              padding: '1.5rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '1rem',
                borderBottom: '1px solid var(--border-subtle)',
                marginBottom: '1.5rem'
              }}
            >
              <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)' }}>Filters</h3>
              <button onClick={() => setMobileFilterOpen(false)}>
                <X size={22} />
              </button>
            </div>

            {/* Mobile Filter Body */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
                  Max Price: {formatPrice(priceRange[1])}
                </span>
                <input
                  type="range"
                  min="500"
                  max="45000"
                  step="500"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  style={{ width: '100%', accentColor: 'var(--color-sage-dark)' }}
                />
              </div>

              <div>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
                  Availability & Deals
                </span>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', marginBottom: '8px' }}>
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                  />
                  In Stock Only
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
                  <input
                    type="checkbox"
                    checked={onSaleOnly}
                    onChange={(e) => setOnSaleOnly(e.target.checked)}
                  />
                  Discounted Only
                </label>
              </div>
            </div>

            <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', gap: '10px' }}>
              <button onClick={resetFilters} className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                Reset
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="btn btn-primary btn-sm"
                style={{ flex: 1 }}
              >
                Apply ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 992px) {
          .shop-layout-grid {
            grid-template-columns: 1fr !important;
          }
          .desktop-filter-sidebar {
            display: none !important;
          }
          .mobile-filter-btn {
            display: inline-flex !important;
          }
          .shop-cards-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          .shop-cards-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1rem 0.65rem !important;
          }
        }
      `}</style>
    </div>
  );
}
