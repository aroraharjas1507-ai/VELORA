import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight, Sparkles } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';
import { toast } from '../store/toastStore';

export default function Wishlist() {
  const { items, clearWishlist } = useWishlistStore();
  const addToCart = useCartStore((state) => state.addToCart);

  const handleMoveAllToCart = () => {
    if (items.length === 0) return;
    items.forEach((product) => {
      addToCart(product, 1);
    });
    toast.success('Moved to Bag', `Added ${items.length} items to your shopping bag.`);
  };

  if (items.length === 0) {
    return (
      <div
        style={{
          backgroundColor: 'var(--color-cream)',
          minHeight: '75vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4rem 1.5rem'
        }}
      >
        <div
          style={{
            maxWidth: '480px',
            textAlign: 'center',
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            padding: '3.5rem 2.5rem',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 12px 36px rgba(37, 40, 32, 0.06)'
          }}
        >
          <div
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-terracotta-soft)',
              color: 'var(--color-terracotta)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto'
            }}
          >
            <Heart size={32} />
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2rem',
              color: 'var(--color-charcoal)',
              marginBottom: '0.75rem'
            }}
          >
            Your Wishlist Awaits.
          </h2>

          <p
            style={{
              color: 'var(--color-muted-gray)',
              fontSize: '1rem',
              lineHeight: 1.6,
              marginBottom: '2rem'
            }}
          >
            Save the things you love and come back to them anytime. Build your intentional wishlist
            of everyday staples and seasonal discoveries.
          </p>

          <Link to="/shop" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
            Explore Products <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'var(--color-cream)', minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* Page Title */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          padding: '2.5rem 0',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem'
            }}
          >
            <div>
              <span className="section-label">SAVED PIECES</span>
              <h1
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2rem, 4vw, 2.8rem)',
                  fontWeight: 500,
                  color: 'var(--color-charcoal)'
                }}
              >
                My Wishlist ({items.length})
              </h1>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handleMoveAllToCart} className="btn btn-primary">
                <ShoppingBag size={16} /> Move All to Bag
              </button>
              <button
                onClick={clearWishlist}
                className="btn btn-secondary"
                style={{ color: 'var(--color-terracotta)' }}
              >
                <Trash2 size={16} /> Clear Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Wishlist Grid */}
      <div className="container" style={{ marginTop: '2.5rem' }}>
        <div className="product-grid">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
