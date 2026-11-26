import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';
import { products } from '../data/products';
import { formatPrice } from '../utils/formatPrice';
import ProductMedia from './ProductMedia';

export default function SearchBar({ isOpen, onClose }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setSearchTerm('');
      setResults([]);
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Debounced search
  useEffect(() => {
    if (!searchTerm.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(() => {
      const query = searchTerm.toLowerCase().trim();
      const matched = products.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.categoryName.toLowerCase().includes(query) ||
          p.subcategory.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.tags?.some((t) => t.toLowerCase().includes(query))
      );
      setResults(matched.slice(0, 6));
    }, 200);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchTerm.trim())}`);
      onClose();
    }
  };

  const handleSelectProduct = (productId) => {
    navigate(`/product/${productId}`);
    onClose();
  };

  const popularSearches = ['French Linen', 'Earbuds', 'Soy Candle', 'Watch', 'Supima Tee', 'Notebook'];

  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 99999 }}>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(37, 40, 32, 0.65)',
              backdropFilter: 'blur(8px)'
            }}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'relative',
              maxWidth: '720px',
              margin: '60px auto 0 auto',
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              boxShadow: '0 24px 60px rgba(0,0,0,0.2)',
              overflow: 'hidden',
              padding: '0'
            }}
          >
            {/* Search Input Bar */}
            <form
              onSubmit={handleSubmit}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '1.25rem 1.5rem',
                borderBottom: '1px solid var(--border-subtle)',
                gap: '1rem'
              }}
            >
              <Search size={22} style={{ color: 'var(--color-sage-dark)', flexShrink: 0 }} />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search products, categories, or materials (e.g. linen, headphones, candle)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  fontSize: '1.05rem',
                  fontFamily: 'var(--font-sans)',
                  color: 'var(--color-charcoal)',
                  background: 'transparent'
                }}
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  style={{
                    color: 'var(--color-muted-gray)',
                    padding: '4px',
                    borderRadius: '50%'
                  }}
                >
                  <X size={18} />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'var(--color-muted-gray)',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--color-cream)'
                }}
              >
                ESC
              </button>
            </form>

            {/* Popular Suggestions when empty */}
            {!searchTerm && (
              <div style={{ padding: '1.75rem 1.5rem' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--color-muted-gray)',
                    marginBottom: '1rem'
                  }}
                >
                  <Sparkles size={14} style={{ color: 'var(--color-terracotta)' }} />
                  Popular Inquiries
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {popularSearches.map((term) => (
                    <button
                      key={term}
                      onClick={() => setSearchTerm(term)}
                      style={{
                        padding: '0.45rem 1rem',
                        borderRadius: '9999px',
                        backgroundColor: 'var(--color-cream)',
                        border: '1px solid var(--border-subtle)',
                        fontSize: '0.86rem',
                        color: 'var(--color-charcoal)',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--color-soft-sage)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--color-cream)';
                      }}
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Live Search Results */}
            {searchTerm && (
              <div style={{ maxHeight: '420px', overflowY: 'auto', padding: '1rem 1.5rem' }}>
                {results.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        color: 'var(--color-muted-gray)',
                        marginBottom: '0.5rem'
                      }}
                    >
                      Matching Products ({results.length})
                    </div>
                    {results.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => handleSelectProduct(product.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '14px',
                          padding: '10px 12px',
                          borderRadius: '10px',
                          cursor: 'pointer',
                          transition: 'background 0.2s',
                          border: '1px solid transparent'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'var(--color-cream)';
                          e.currentTarget.style.borderColor = 'var(--border-subtle)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent';
                          e.currentTarget.style.borderColor = 'transparent';
                        }}
                      >
                        <div
                          style={{
                            width: '48px',
                            height: '56px',
                            borderRadius: '6px',
                            backgroundColor: '#EAE6DF',
                            overflow: 'hidden',
                            flexShrink: 0
                          }}
                        >
                          <ProductMedia product={product} alt={product.name} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <span
                            style={{
                              fontSize: '0.7rem',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                              letterSpacing: '0.05em',
                              color: 'var(--color-sage-dark)'
                            }}
                          >
                            {product.categoryName} • {product.subcategory}
                          </span>
                          <h4
                            style={{
                              fontSize: '0.92rem',
                              fontWeight: 600,
                              color: 'var(--color-charcoal)',
                              lineHeight: 1.3,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis'
                            }}
                          >
                            {product.name}
                          </h4>
                          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                            {formatPrice(product.price)}
                          </span>
                        </div>
                        <ArrowRight size={16} style={{ color: 'var(--color-muted-light)', flexShrink: 0 }} />
                      </div>
                    ))}

                    <button
                      onClick={handleSubmit}
                      style={{
                        marginTop: '10px',
                        padding: '10px',
                        textAlign: 'center',
                        fontSize: '0.86rem',
                        fontWeight: 600,
                        color: 'var(--color-sage-dark)',
                        backgroundColor: 'var(--color-soft-sage-light)',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      View all results for "{searchTerm}" →
                    </button>
                  </div>
                ) : (
                  <div style={{ padding: '2.5rem 1rem', textAlign: 'center' }}>
                    <p style={{ fontWeight: 600, color: 'var(--color-charcoal)', marginBottom: '4px' }}>
                      No matches found for "{searchTerm}"
                    </p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-muted-gray)' }}>
                      Try searching with different keywords like "linen", "candle", or "watch"
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
