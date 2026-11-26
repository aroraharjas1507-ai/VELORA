import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, Check } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { toast } from '../store/toastStore';
import { formatPrice } from '../utils/formatPrice';
import { calculateDiscount } from '../utils/calculateDiscount';
import ProductMedia from './ProductMedia';

export default function ProductCard({ product, showQuickAdd = true }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const navigate = useNavigate();
  const addToCart = useCartStore((state) => state.addToCart);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isWishlisted = useWishlistStore((state) => state.isWishlisted(product.id));

  const discountPercent = calculateDiscount(product.price, product.originalPrice);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product);
    if (added) {
      toast.success('Saved to Wishlist', product.name, product);
    } else {
      toast.info('Removed from Wishlist', product.name);
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAdding) return;

    setIsAdding(true);
    addToCart(product, 1);
    toast.cart(product, 1);

    setTimeout(() => {
      setIsAdding(false);
    }, 900);
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const fallbackPlaceholder =
    'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80';

  return (
    <div
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        overflow: 'hidden',
        border: '1px solid var(--border-subtle)',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        transform: isHovered ? 'translateY(-5px)' : 'translateY(0)',
        boxShadow: isHovered
          ? '0 16px 32px -8px rgba(37, 40, 32, 0.12)'
          : '0 2px 8px rgba(37, 40, 32, 0.04)'
      }}
    >
      {/* Image Container with 4:5 Aspect Ratio */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          paddingTop: '120%', // 4:5 ratio
          backgroundColor: '#F3EFE7',
          overflow: 'hidden'
        }}
      >
        <div style={{ position: 'absolute', inset: 0 }}>
          <ProductMedia product={product} alt={product.name} hovered={isHovered} />
        </div>

        {/* Badges Overlay (Top-Left) */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            zIndex: 2
          }}
        >
          {product.collection === 'offcut' && (
            <span
              className="badge"
              style={{
                backgroundColor: 'var(--color-terracotta)',
                color: 'var(--color-white)',
                fontSize: '0.64rem',
              }}
            >
              Atelier Drop
            </span>
          )}
          {product.collection === 'maison' && (
            <span
              className="badge"
              style={{
                backgroundColor: 'var(--color-charcoal)',
                color: 'var(--color-cream)',
                fontSize: '0.64rem',
              }}
            >
              Fitting Room
            </span>
          )}
          {product.bestseller && (
            <span
              style={{
                backgroundColor: 'var(--color-charcoal)',
                color: 'var(--color-cream)',
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                padding: '3px 8px',
                borderRadius: '4px'
              }}
            >
              Bestseller
            </span>
          )}

          {discountPercent > 0 && (
            <span
              style={{
                backgroundColor: 'var(--color-terracotta)',
                color: '#FFFFFF',
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                padding: '3px 8px',
                borderRadius: '4px'
              }}
            >
              -{discountPercent}%
            </span>
          )}

          {product.isNew && !product.bestseller && (
            <span
              style={{
                backgroundColor: 'var(--color-sage-dark)',
                color: '#FFFFFF',
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                padding: '3px 8px',
                borderRadius: '4px'
              }}
            >
              New
            </span>
          )}
        </div>

        {/* Wishlist Button (Top-Right) */}
        <button
          onClick={handleWishlistClick}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isWishlisted ? 'var(--color-terracotta)' : 'var(--color-charcoal)',
            zIndex: 3,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            transition: 'all 0.2s ease',
            transform: isHovered || isWishlisted ? 'scale(1)' : 'scale(0.92)'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <Heart
            size={18}
            fill={isWishlisted ? 'var(--color-terracotta)' : 'transparent'}
            stroke={isWishlisted ? 'var(--color-terracotta)' : 'currentColor'}
          />
        </button>

        {/* Quick Add Overlay on Hover for Desktop */}
        {showQuickAdd && (
          <div
            style={{
              position: 'absolute',
              bottom: '12px',
              left: '12px',
              right: '12px',
              zIndex: 3,
              transition: 'all 0.25s ease',
              opacity: isHovered ? 1 : 0,
              transform: isHovered ? 'translateY(0)' : 'translateY(8px)',
              pointerEvents: isHovered ? 'auto' : 'none'
            }}
          >
            <button
              onClick={handleAddToCart}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                backgroundColor: isAdding ? 'var(--color-sage-dark)' : 'var(--color-charcoal)',
                color: '#FFFFFF',
                borderRadius: '8px',
                fontSize: '0.82rem',
                fontWeight: 600,
                letterSpacing: '0.04em',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                transition: 'background-color 0.2s ease'
              }}
            >
              {isAdding ? (
                <>
                  <Check size={16} /> Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag size={16} /> Quick Add to Bag
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Product Details Section */}
      <div
        style={{
          padding: '1rem 1rem 1.15rem 1rem',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'space-between'
        }}
      >
        <div>
          {/* Category & Rating */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.35rem'
            }}
          >
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--color-sage-dark)'
              }}
            >
              {product.categoryName}
            </span>

            <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
              <Star size={13} fill="#E5A638" stroke="#E5A638" />
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                {product.rating}
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--color-muted-gray)' }}>
                ({product.reviewCount})
              </span>
            </div>
          </div>

          {/* Product Name */}
          <h3
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.94rem',
              fontWeight: 600,
              color: 'var(--color-charcoal)',
              lineHeight: 1.35,
              marginBottom: '0.65rem',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              minHeight: '2.5rem'
            }}
          >
            {product.name}
          </h3>
        </div>

        {/* Price & Action Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            paddingTop: '0.5rem',
            borderTop: '1px solid var(--border-subtle)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
            <span
              style={{
                fontSize: '1.05rem',
                fontWeight: 700,
                color: 'var(--color-charcoal)'
              }}
            >
              {formatPrice(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--color-muted-gray)',
                  textDecoration: 'line-through'
                }}
              >
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Mobile-only visible quick add icon button */}
          <button
            onClick={handleAddToCart}
            aria-label="Add to cart"
            className="mobile-quick-add"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-cream-subtle)',
              border: '1px solid var(--border-medium)',
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-charcoal)'
            }}
          >
            <ShoppingBag size={15} />
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-quick-add {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
}
