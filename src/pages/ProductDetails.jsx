import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  Star,
  Check,
  Truck,
  RotateCcw,
  ShieldCheck,
  ChevronRight,
  Minus,
  Plus,
  Share2,
  MapPin,
  Clock,
  Sparkles,
  Info
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import ProductMedia from '../components/ProductMedia';
import { products } from '../data/products';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useRecentlyViewedStore } from '../store/recentlyViewedStore';
import { toast } from '../store/toastStore';
import { formatPrice } from '../utils/formatPrice';
import { calculateDiscount } from '../utils/calculateDiscount';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find product by id or fallback to first
  const product = products.find((p) => p.id === id) || products[0];

  // Gallery state
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState(null); // { verified: boolean, message: string }
  const [activeTab, setActiveTab] = useState('details'); // 'details' | 'specs' | 'reviews'

  // Stores
  const addToCart = useCartStore((state) => state.addToCart);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isWishlisted = useWishlistStore((state) => state.isWishlisted(product.id));
  const { recentProducts, addRecentlyViewed } = useRecentlyViewedStore();

  // Reset state when product id changes
  useEffect(() => {
    setSelectedImageIndex(0);
    setQuantity(1);
    setPincodeStatus(null);
    addRecentlyViewed(product);
  }, [id, product]);

  const discountPercent = calculateDiscount(product.price, product.originalPrice);
  const galleryImages = product.images && product.images.length > 0
    ? product.images
    : [product.image];

  // Related products from same category
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Filter recently viewed excluding current product
  const otherRecentlyViewed = recentProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const handleQuantityChange = (delta) => {
    const newQty = quantity + delta;
    if (newQty >= 1 && newQty <= (product.stock || 99)) {
      setQuantity(newQty);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.cart(product, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product);
    if (added) {
      toast.success('Saved to Wishlist', product.name, product);
    } else {
      toast.info('Removed from Wishlist', product.name);
    }
  };

  const handlePincodeCheck = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setPincodeStatus({
        verified: false,
        message: 'Please enter a valid 6-digit Indian PIN code'
      });
      return;
    }

    // Realistic delivery estimation: 2-3 business days
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 3);
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    const dateString = deliveryDate.toLocaleDateString('en-IN', options);

    setPincodeStatus({
      verified: true,
      message: `Delivery available! Expected by ${dateString}. Free standard shipping.`
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out ${product.name} on VELORA`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.info('Link Copied', 'Product link copied to your clipboard!');
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--color-cream)', minHeight: '100vh', paddingBottom: '6rem' }}>
      {/* Breadcrumb Strip */}
      <div
        style={{
          borderBottom: '1px solid var(--border-subtle)',
          backgroundColor: '#FFFFFF',
          padding: '0.85rem 0'
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.82rem',
              color: 'var(--color-muted-gray)',
              flexWrap: 'wrap'
            }}
          >
            <Link to="/" style={{ color: 'var(--color-charcoal-light)' }}>
              Home
            </Link>
            <ChevronRight size={14} />
            <Link to="/shop" style={{ color: 'var(--color-charcoal-light)' }}>
              Shop
            </Link>
            <ChevronRight size={14} />
            <Link
              to={`/category/${product.category}`}
              style={{ color: 'var(--color-charcoal-light)', textTransform: 'capitalize' }}
            >
              {product.categoryName}
            </Link>
            <ChevronRight size={14} />
            <span
              style={{
                color: 'var(--color-charcoal)',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: '280px'
              }}
            >
              {product.name}
            </span>
          </div>
        </div>
      </div>

      {/* Main Product Showcase Section */}
      <div className="container" style={{ marginTop: '2.5rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '3.5rem',
            alignItems: 'start'
          }}
          className="product-details-grid"
        >
          {/* Left Gallery Column (Span 6) */}
          <div style={{ gridColumn: 'span 6' }} className="product-gallery-col">
            {/* Main Primary Image */}
            <div
              style={{
                position: 'relative',
                borderRadius: '20px',
                overflow: 'hidden',
                backgroundColor: '#F3EFE7',
                border: '1px solid var(--border-subtle)',
                boxShadow: '0 8px 30px rgba(37, 40, 32, 0.08)',
                aspectRatio: '4/5',
                marginBottom: '1rem'
              }}
            >
              <ProductMedia
                product={product}
                imageIndex={selectedImageIndex}
                alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />

              {/* Badges on Gallery */}
              <div
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  display: 'flex',
                  gap: '8px'
                }}
              >
                {discountPercent > 0 && (
                  <span className="badge badge-sale">-{discountPercent}% OFF</span>
                )}
                {product.bestseller && (
                  <span className="badge badge-bestseller">BESTSELLER</span>
                )}
              </div>
            </div>

            {/* Thumbnail Strip */}
            {galleryImages.length > 1 && (
              <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '4px' }}>
                {galleryImages.map((imgUrl, idx) => {
                  const isSelected = selectedImageIndex === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      style={{
                        width: '74px',
                        height: '84px',
                        borderRadius: '10px',
                        overflow: 'hidden',
                        border: isSelected
                          ? '2px solid var(--color-charcoal)'
                          : '1px solid var(--border-medium)',
                        backgroundColor: '#F3EFE7',
                        padding: 0,
                        flexShrink: 0,
                        opacity: isSelected ? 1 : 0.65,
                        transition: 'all 0.2s'
                      }}
                    >
                      <img
                        src={imgUrl}
                        alt={`${product.name} angle ${idx + 1}`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Product Details Column (Span 6) */}
          <div style={{ gridColumn: 'span 6' }} className="product-info-col">
            {/* Category & Rating */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.75rem'
              }}
            >
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  color: 'var(--color-sage-dark)'
                }}
              >
                {product.categoryName} • {product.subcategory}
              </span>

              <button
                onClick={handleShare}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '0.8rem',
                  color: 'var(--color-muted-gray)',
                  padding: '4px 8px',
                  borderRadius: '6px'
                }}
              >
                <Share2 size={15} /> Share
              </button>
            </div>

            {/* Product Title */}
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.9rem, 3.5vw, 2.6rem)',
                fontWeight: 500,
                color: 'var(--color-charcoal)',
                lineHeight: 1.2,
                marginBottom: '1rem',
                letterSpacing: '-0.015em'
              }}
            >
              {product.name}
            </h1>

            {/* Ratings & Reviews summary */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '1.5rem',
                paddingBottom: '1.25rem',
                borderBottom: '1px solid var(--border-subtle)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.floor(product.rating) ? '#C8795B' : 'transparent'}
                    stroke="#C8795B"
                  />
                ))}
              </div>
              <span style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-charcoal)' }}>
                {product.rating}
              </span>
              <span style={{ color: 'var(--color-muted-gray)', fontSize: '0.85rem' }}>•</span>
              <span style={{ color: 'var(--color-muted-gray)', fontSize: '0.85rem' }}>
                {product.reviewCount} customer reviews
              </span>
            </div>

            {/* Price Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '12px',
                marginBottom: '1.5rem'
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '2.2rem',
                  fontWeight: 600,
                  color: 'var(--color-charcoal)'
                }}
              >
                {formatPrice(product.price)}
              </span>

              {product.originalPrice > product.price && (
                <>
                  <span
                    style={{
                      fontSize: '1.15rem',
                      color: 'var(--color-muted-gray)',
                      textDecoration: 'line-through'
                    }}
                  >
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span
                    style={{
                      backgroundColor: 'var(--color-terracotta-soft)',
                      color: 'var(--color-terracotta)',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: '4px'
                    }}
                  >
                    Save {formatPrice(product.originalPrice - product.price)} ({discountPercent}%)
                  </span>
                </>
              )}
            </div>

            {/* Stock Availability Pill */}
            <div style={{ marginBottom: '1.75rem' }}>
              {product.stock > 0 ? (
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.85rem',
                    color: product.stock <= 5 ? 'var(--color-terracotta)' : 'var(--color-sage-dark)',
                    fontWeight: 600
                  }}
                >
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor:
                        product.stock <= 5 ? 'var(--color-terracotta)' : 'var(--color-sage-dark)'
                    }}
                  />
                  {product.stock <= 5
                    ? `Only ${product.stock} items left in stock — order soon`
                    : `In Stock (${product.stock} units available)`}
                </div>
              ) : (
                <span style={{ color: 'var(--color-terracotta)', fontWeight: 600, fontSize: '0.85rem' }}>
                  Currently Out of Stock
                </span>
              )}
            </div>

            {/* Short Narrative Description */}
            <p
              style={{
                fontSize: '0.98rem',
                color: 'var(--color-charcoal-light)',
                lineHeight: 1.7,
                marginBottom: '2rem'
              }}
            >
              {product.description}
            </p>

            {/* Quantity Stepper & Action Buttons */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '1rem',
                flexWrap: 'wrap'
              }}
            >
              {/* Stepper */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid var(--border-medium)',
                  borderRadius: '10px',
                  padding: '4px'
                }}
              >
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  style={{
                    width: '36px',
                    height: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: quantity <= 1 ? 'var(--color-muted-light)' : 'var(--color-charcoal)'
                  }}
                >
                  <Minus size={16} />
                </button>
                <span
                  style={{
                    width: '38px',
                    textAlign: 'center',
                    fontWeight: 700,
                    fontSize: '0.95rem'
                  }}
                >
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= (product.stock || 99)}
                  aria-label="Increase quantity"
                  style={{
                    width: '36px',
                    height: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color:
                      quantity >= (product.stock || 99)
                        ? 'var(--color-muted-light)'
                        : 'var(--color-charcoal)'
                  }}
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="btn btn-primary"
                style={{
                  flex: '1 1 200px',
                  padding: '0.95rem 1.5rem',
                  fontSize: '0.92rem'
                }}
              >
                <ShoppingBag size={18} /> Add to Cart
              </button>

              {/* Wishlist Button */}
              <button
                onClick={handleWishlist}
                aria-label="Save to Wishlist"
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '10px',
                  border: '1.5px solid var(--border-medium)',
                  backgroundColor: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isWishlisted ? 'var(--color-terracotta)' : 'var(--color-charcoal)',
                  transition: 'all 0.2s'
                }}
              >
                <Heart
                  size={22}
                  fill={isWishlisted ? 'var(--color-terracotta)' : 'transparent'}
                  stroke={isWishlisted ? 'var(--color-terracotta)' : 'currentColor'}
                />
              </button>
            </div>

            {/* Buy Now Button (Direct to Checkout) */}
            <button
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="btn btn-dark"
              style={{
                width: '100%',
                padding: '0.95rem 1.5rem',
                fontSize: '0.95rem',
                marginBottom: product.collection ? '0.85rem' : '2rem'
              }}
            >
              Buy Now with 1-Click Checkout →
            </button>

            {product.collection === 'offcut' && (
              <Link
                to={`/atelier?item=${product.offcutIndex ?? 0}`}
                className="btn btn-terracotta"
                style={{
                  width: '100%',
                  marginBottom: '2rem',
                }}
              >
                See it on the Atelier Rail →
              </Link>
            )}

            {product.collection === 'maison' && (
              <Link
                to={`/fitting-room?wear=${product.maisonKey ?? ''}`}
                className="btn btn-secondary"
                style={{
                  width: '100%',
                  backgroundColor: 'var(--color-soft-sage-light)',
                  borderColor: 'var(--color-sage-dark)',
                  color: 'var(--color-charcoal)',
                  marginBottom: '2rem',
                }}
              >
                <Sparkles size={16} />
                Try This Piece in the Fitting Room →
              </Link>
            )}

            {/* PIN Code Delivery Checker Box */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '14px',
                padding: '1.25rem 1.5rem',
                border: '1px solid var(--border-subtle)',
                marginBottom: '2rem'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  marginBottom: '0.75rem',
                  color: 'var(--color-charcoal)'
                }}
              >
                <MapPin size={17} style={{ color: 'var(--color-sage-dark)' }} />
                Check Delivery Availability & Estimated Date
              </div>

              <form onSubmit={handlePincodeCheck} style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit PIN code (e.g. 560038)"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  style={{
                    flex: 1,
                    padding: '0.65rem 0.85rem',
                    border: '1px solid var(--border-medium)',
                    borderRadius: '8px',
                    fontSize: '0.88rem',
                    outline: 'none'
                  }}
                />
                <button type="submit" className="btn btn-secondary btn-sm" style={{ padding: '0.65rem 1.25rem' }}>
                  Verify
                </button>
              </form>

              {pincodeStatus && (
                <div
                  style={{
                    marginTop: '0.75rem',
                    fontSize: '0.82rem',
                    color: pincodeStatus.verified ? 'var(--color-sage-dark)' : 'var(--color-terracotta)',
                    fontWeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  {pincodeStatus.verified ? <Check size={14} /> : <Info size={14} />}
                  <span>{pincodeStatus.message}</span>
                </div>
              )}
            </div>

            {/* Value Guarantees list */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1rem',
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--border-subtle)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Truck size={18} style={{ color: 'var(--color-sage-dark)' }} />
                <span style={{ fontSize: '0.82rem', color: 'var(--color-charcoal-light)' }}>
                  Free shipping over ₹999
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <RotateCcw size={18} style={{ color: 'var(--color-sage-dark)' }} />
                <span style={{ fontSize: '0.82rem', color: 'var(--color-charcoal-light)' }}>
                  15-Day Mindful Returns
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={18} style={{ color: 'var(--color-sage-dark)' }} />
                <span style={{ fontSize: '0.82rem', color: 'var(--color-charcoal-light)' }}>
                  100% Authentic Guarantee
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={18} style={{ color: 'var(--color-sage-dark)' }} />
                <span style={{ fontSize: '0.82rem', color: 'var(--color-charcoal-light)' }}>
                  Curated Craftsmanship
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Info Section: Details, Specifications, Customer Reviews */}
        <div
          style={{
            marginTop: '5rem',
            backgroundColor: '#FFFFFF',
            borderRadius: '20px',
            border: '1px solid var(--border-subtle)',
            overflow: 'hidden'
          }}
        >
          {/* Tabs Navigation */}
          <div
            style={{
              display: 'flex',
              borderBottom: '1px solid var(--border-subtle)',
              backgroundColor: 'var(--color-cream-light)'
            }}
          >
            {[
              { id: 'details', label: 'Product Highlights' },
              { id: 'specs', label: 'Specifications & Care' },
              { id: 'reviews', label: `Reviews (${product.reviewCount})` }
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: '1.15rem 2rem',
                    fontSize: '0.92rem',
                    fontWeight: 600,
                    color: isActive ? 'var(--color-charcoal)' : 'var(--color-muted-gray)',
                    borderBottom: isActive ? '2.5px solid var(--color-charcoal)' : 'none',
                    backgroundColor: isActive ? '#FFFFFF' : 'transparent',
                    transition: 'all 0.2s'
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div style={{ padding: '2.5rem' }}>
            {activeTab === 'details' && (
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.4rem',
                    marginBottom: '1rem'
                  }}
                >
                  Thoughtful Design & Materiality
                </h3>
                <p
                  style={{
                    fontSize: '0.98rem',
                    color: 'var(--color-charcoal-light)',
                    lineHeight: 1.75,
                    marginBottom: '1.5rem',
                    maxWidth: '800px'
                  }}
                >
                  {product.description} Every detail has been engineered with restraint and purpose,
                  balancing tactile pleasure with enduring everyday durability.
                </p>

                {product.details && (
                  <ul
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      maxWidth: '700px'
                    }}
                  >
                    {product.details.map((detail, idx) => (
                      <li
                        key={idx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '10px',
                          fontSize: '0.92rem',
                          color: 'var(--color-charcoal)'
                        }}
                      >
                        <Check
                          size={16}
                          style={{
                            color: 'var(--color-sage-dark)',
                            marginTop: '4px',
                            flexShrink: 0
                          }}
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {activeTab === 'specs' && (
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.4rem',
                    marginBottom: '1.5rem'
                  }}
                >
                  Technical Specifications
                </h3>
                {product.specifications ? (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                      gap: '1.25rem',
                      maxWidth: '850px'
                    }}
                  >
                    {Object.entries(product.specifications).map(([key, val]) => (
                      <div
                        key={key}
                        style={{
                          padding: '1rem',
                          backgroundColor: 'var(--color-cream-light)',
                          borderRadius: '8px',
                          border: '1px solid var(--border-subtle)'
                        }}
                      >
                        <span
                          style={{
                            display: 'block',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            color: 'var(--color-muted-gray)',
                            marginBottom: '4px'
                          }}
                        >
                          {key}
                        </span>
                        <span style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                          {val}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: 'var(--color-muted-gray)' }}>Specifications available upon request.</p>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '2rem',
                    flexWrap: 'wrap',
                    gap: '1rem'
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.4rem',
                        marginBottom: '0.25rem'
                      }}
                    >
                      Customer Reviews
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--color-muted-gray)' }}>
                      Overall rating {product.rating} out of 5 based on {product.reviewCount} verified purchases
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {[
                    {
                      name: 'Isha Nair',
                      date: 'Verified Buyer • 5 days ago',
                      rating: 5,
                      comment:
                        'The quality surpassed my expectations. The tactile feel is unmistakable and it arrived in gorgeous plastic-free packaging.'
                    },
                    {
                      name: 'Vikram Joshi',
                      date: 'Verified Buyer • 2 weeks ago',
                      rating: 5,
                      comment:
                        'Worth every rupee. Outstanding craftsmanship and matches the photos completely.'
                    }
                  ].map((review, i) => (
                    <div
                      key={i}
                      style={{
                        padding: '1.25rem',
                        backgroundColor: 'var(--color-cream-light)',
                        borderRadius: '12px',
                        border: '1px solid var(--border-subtle)'
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '6px'
                        }}
                      >
                        <strong style={{ fontSize: '0.92rem', color: 'var(--color-charcoal)' }}>
                          {review.name}
                        </strong>
                        <div style={{ display: 'flex', gap: '2px' }}>
                          {[...Array(review.rating)].map((_, idx) => (
                            <Star key={idx} size={14} fill="#C8795B" stroke="#C8795B" />
                          ))}
                        </div>
                      </div>
                      <span
                        style={{
                          display: 'block',
                          fontSize: '0.74rem',
                          color: 'var(--color-muted-gray)',
                          marginBottom: '8px'
                        }}
                      >
                        {review.date}
                      </span>
                      <p style={{ fontSize: '0.88rem', color: 'var(--color-charcoal-light)' }}>
                        {review.comment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div style={{ marginTop: '5rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '2rem'
              }}
            >
              <div>
                <span className="section-label">RECOMMENDED EDITS</span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem' }}>
                  Complete the Aesthetic
                </h2>
              </div>
              <Link
                to={`/category/${product.category}`}
                style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-sage-dark)' }}
              >
                More in {product.categoryName} →
              </Link>
            </div>

            <div className="product-grid">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* Recently Viewed Products */}
        {otherRecentlyViewed.length > 0 && (
          <div style={{ marginTop: '5rem' }}>
            <span className="section-label">YOUR BROWSING PATH</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.85rem', marginBottom: '2rem' }}>
              Recently Viewed
            </h2>
            <div className="product-grid">
              {otherRecentlyViewed.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .product-details-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .product-gallery-col, .product-info-col {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </div>
  );
}
